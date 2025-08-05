const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

// Activate the extension
function activate(context) {
    // Register commands
    let readFileCommand = vscode.commands.registerCommand('extension.readFile', readFile);
    let createFileCommand = vscode.commands.registerCommand('extension.createFile', createFile);
    let listFilesCommand = vscode.commands.registerCommand('extension.listFiles', listFiles);

    context.subscriptions.push(readFileCommand);
    context.subscriptions.push(createFileCommand);
    context.subscriptions.push(listFilesCommand);
}

// Read and analyze a specified file
async function readFile() {
    const fileUri = await vscode.window.showOpenDialog({
        canSelectMany: false,
        filters: {
            'Text Files': ['txt', 'md', 'js', 'json'],
            'All Files': ['*']
        }
    });

    if (fileUri && fileUri[0]) {
        fs.readFile(fileUri[0].fsPath, 'utf8', (err, data) => {
            if (err) {
                vscode.window.showErrorMessage('Error reading file: ' + err.message);
                return;
            }
            vscode.window.showInformationMessage('File content: ' + data);
        });
    }
}

// Create a new file with intelligent content
async function createFile() {
    const fileName = await vscode.window.showInputBox({ prompt: 'Enter the name of the new file (with extension)' });
    if (fileName) {
        const filePath = path.join(vscode.workspace.rootPath || '', fileName);
        const content = 'This is a new file created by the VS Code extension.';
        
        fs.writeFile(filePath, content, (err) => {
            if (err) {
                vscode.window.showErrorMessage('Error creating file: ' + err.message);
                return;
            }
            vscode.window.showInformationMessage('File created: ' + filePath);
        });
    }
}

// List files in the current workspace
function listFiles() {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
        vscode.window.showErrorMessage('No workspace folder found.');
        return;
    }

    const folderPath = workspaceFolders[0].uri.fsPath;
    fs.readdir(folderPath, (err, files) => {
        if (err) {
            vscode.window.showErrorMessage('Error listing files: ' + err.message);
            return;
        }
        vscode.window.showInformationMessage('Files: ' + files.join(', '));
    });
}

// Deactivate the extension
function deactivate() {}

module.exports = {
    activate,
    deactivate
};