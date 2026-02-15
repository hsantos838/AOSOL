const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Controle AOSOL",
    webPreferences: {
      nodeIntegration: true,    // Permite usar o require('fs')
      contextIsolation: false,  // Necessário para o nodeIntegration funcionar
      webSecurity: false        // Permite carregar as fotos que estão no seu HD
    }
  });

  win.loadFile('AOSOL.html');
  
  // Opcional: Abre a consola de erros automaticamente para o ajudar a depurar
  // win.webContents.openDevTools(); 
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});