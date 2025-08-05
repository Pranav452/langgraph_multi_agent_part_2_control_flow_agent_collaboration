const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

/**
 * Tool to read and analyze files in the workspace.
 */
class FileReader {
    static async readFile(filePath) {
        try {
            const data = await fs.promises.readFile(filePath, 'utf8');
            return data;
        } catch (error) {
            console.error(`Error reading file ${filePath}:`, error);
            throw new Error('File read error');
        }
    }
}

/**
 * Tool to create new files with specified content.
 */
class FileCreator {
    static async createFile(filePath, content) {
        try {
            await fs.promises.writeFile(filePath, content, 'utf8');
            return `File created at ${filePath}`;
        } catch (error) {
            console.error(`Error creating file ${filePath}:`, error);
            throw new Error('File creation error');
        }
    }
}

/**
 * Tool to list files in the current workspace.
 */
class FileLister {
    static async listFiles(directoryPath) {
        try {
            const files = await fs.promises.readdir(directoryPath);
            return files.map(file => path.join(directoryPath, file));
        } catch (error) {
            console.error(`Error listing files in ${directoryPath}:`, error);
            throw new Error('File listing error');
        }
    }
}

/**
 * Main function to integrate tools into the LangGraph agent.
 */
async function integrateLangGraphTools() {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
        vscode.window.showErrorMessage('No workspace folder found.');
        return;
    }

    const currentFolder = workspaceFolders[0].uri.fsPath;

    // Example usage of the tools
    try {
        const files = await FileLister.listFiles(currentFolder);
        console.log('Files in workspace:', files);

        const fileContent = await FileReader.readFile(path.join(currentFolder, 'example.txt'));
        console.log('Content of example.txt:', fileContent);

        const createMessage = await FileCreator.createFile(path.join(currentFolder, 'newFile.txt'), 'Hello, World!');
        console.log(createMessage);
    } catch (error) {
        vscode.window.showErrorMessage(error.message);
    }
}

// Activate the extension
function activate(context) {
    integrateLangGraphTools();
}

// Deactivate the extension
function deactivate() {}

module.exports = {
    activate,
    deactivate
};