import { join as pathJoin } from 'path'
import { app, BrowserWindow, screen, type BrowserWindowConstructorOptions } from 'electron'

class Main {
    private screenSize: Electron.Size
    private mainWindow: BrowserWindow

    constructor() {
        app.on('ready', () => {
            this.screenSize = screen.getPrimaryDisplay().bounds
            this.mainWindow = new BrowserWindow({
                show: true,
                width: this.screenSize.width,
                height: this.screenSize.height,
                center: true,
                frame: false,
                kiosk: true,
                fullscreenable: true,
                fullscreen: true,
                webPreferences: {
                    //preload: pathJoin(import.meta.dirname, 'preload.ts'),
                    spellcheck: false,
                    nodeIntegration: false, // gus said he would kill me if i turned this back on
                    sandbox: false,
                }
            })
            this.mainWindow.loadURL('https://kracked.io')
            this.mainWindow.moveTop()
        })
    }
}

new Main()