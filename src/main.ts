import { join as pathJoin } from 'path'
import { app, BrowserWindow, screen } from 'electron'

class Main {
    private screenSize: Electron.Size
    private mainWindow: BrowserWindow

    constructor() {
        this.applyFlags()
        app.commandLine.appendSwitch('disable-frame-rate-limit')
        app.commandLine.appendSwitch('disable-gpu-vsync')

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

    applyFlags() {
        // FPS Uncap
        app.commandLine.appendSwitch('disable-frame-rate-limit')
        app.commandLine.appendSwitch('disable-gpu-vsync')

        // Generic Flags
        app.commandLine.appendSwitch('disable-breakpad')
        app.commandLine.appendSwitch('disable-logging')
        app.commandLine.appendSwitch('disable-2d-canvas-clip-aa')
        app.commandLine.appendSwitch('disable-hang-monitor')
        app.commandLine.appendSwitch('no-pings')
        app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required')

        // No Backgrounding
        app.commandLine.appendSwitch('disable-background-timer-throttling')
        app.commandLine.appendSwitch('disable-renderer-backgrounding')

        // Rasterisation Flags
        app.commandLine.appendSwitch('enable-gpu-rasterization')
        app.commandLine.appendSwitch('disable-gpu-driver-bug-workarounds')
        app.commandLine.appendSwitch('disable-software-rasterizer')

        // Experimental Flags
        app.commandLine.appendSwitch('renderer-process-limit', '100')
        app.commandLine.appendSwitch('ignore-gpu-blocklist')
        app.commandLine.appendSwitch('enable-native-gpu-memory-buffers') // linux-specific
        app.commandLine.appendSwitch('ignore-gpu-blocklist')
        app.commandLine.appendSwitch('disable-best-effort-tasks')
        app.commandLine.appendSwitch('raise-timer-frequency')
        app.commandLine.appendSwitch('force-high-performance-gpu')
    }
}

new Main()