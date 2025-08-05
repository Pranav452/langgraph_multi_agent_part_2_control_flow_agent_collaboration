const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

// Function to read a file
async function readFile(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                return reject(`Error reading file: ${err.message}`);
            }
            resolve(data);
        });
    });
}

// Function to create a new file
async function createFile(filePath, content) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, content, (err) => {
            if (err) {
                return reject(`Error creating file: ${err.message}`);
            }
            resolve(`File created at: ${filePath}`);
        });
    });
}

// Function to list files in a directory
async function listFiles(directoryPath) {
    return new Promise((resolve, reject) => {
        fs.readdir(directoryPath, (err, files) => {
            if (err) {
                return reject(`Error listing files: ${err.message}`);
            }
            resolve(files);
        });
    });
}

// Command to read a file
async function handleReadFileCommand() {
    const filePath = await vscode.window.showInputBox({ prompt: 'Enter the file path to read' });
    if (filePath) {
        try {
            const content = await readFile(filePath);
            vscode.window.showInformationMessage(`File content: ${content}`);
        } catch (error) {
            vscode.window.showErrorMessage(error);
        }
    }
}

// Command to create a file
async function handleCreateFileCommand() {
    const filePath = await vscode.window.showInputBox({ prompt: 'Enter the file path to create' });
    const content = await vscode.window.showInputBox({ prompt: 'Enter the content for the new file' });
    if (filePath && content) {
        try {
            const message = await createFile(filePath, content);
            vscode.window.showInformationMessage(message);
        } catch (error) {
            vscode.window.showErrorMessage(error);
        }
    }
}

// Command to list files
async function handleListFilesCommand() {
    const directoryPath = await vscode.window.showInputBox({ prompt: 'Enter the directory path to list files' });
    if (directoryPath) {
        try {
            const files = await listFiles(directoryPath);
            vscode.window.showInformationMessage(`Files: ${files.join(', ')}`);
        } catch (error) {
            vscode.window.showErrorMessage(error);
        }
    }
}

// Activate the extension
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('extension.readFile', handleReadFileCommand),
        vscode.commands.registerCommand('extension.createFile', handleCreateFileCommand),
        vscode.commands.registerCommand('extension.listFiles', handleListFilesCommand)
    );
}

// Deactivate the extension
function deactivate() {}

module.exports = {
    activate,
    deactivate
};