// Stof for VS Code: highlighting (the grammar) plus the Stof language server ("stof lsp" from the Stof CLI)
// for errors and warnings, the outline, go to definition, and hover docs.

import * as vscode from 'vscode';
import { LanguageClient, LanguageClientOptions, ServerOptions } from 'vscode-languageclient/node';

let client: LanguageClient | undefined;

export function activate(context: vscode.ExtensionContext) {
    startServer();

    // pick up a new server path without reloading the window
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(async (event) => {
        if (event.affectsConfiguration('stof.server.path')) {
            await client?.stop();
            startServer();
        }
    }));
}

export function deactivate() {
    return client?.stop();
}

async function startServer() {
    const command = vscode.workspace.getConfiguration('stof').get<string>('server.path') || 'stof';
    const serverOptions: ServerOptions = { command, args: ['lsp'] };
    const clientOptions: LanguageClientOptions = {
        documentSelector: [{ scheme: 'file', language: 'stof' }],
    };
    client = new LanguageClient('stof', 'Stof', serverOptions, clientOptions);
    try {
        await client.start();
    } catch {
        client = undefined;
        vscode.window.showWarningMessage(
            `Stof: couldn't start the language server ("${command} lsp"). Install the Stof CLI ` +
            `(cargo install stof-cli) or set "stof.server.path". Highlighting still works without it.`
        );
    }
}
