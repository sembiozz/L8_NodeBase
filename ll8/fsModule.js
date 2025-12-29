const fs = require('fs');
const path = require('path');
function writeFileSync(filePath, data) {
    try {
        fs.writeFileSync(filePath, data);
        console.log(`Файл ${filePath} успешно записан (синхронно)`);
        return true;
    } catch (error) {
        console.error(`Ошибка записи файла ${filePath}:`, error.message);
        return false;
    }
}
function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`Файл ${filePath} успешно прочитан (синхронно)`);
        return data;
    } catch (error) {
        console.error(`Ошибка чтения файла ${filePath}:`, error.message);
        return null;
    }
}
function updateFileSync(filePath, newData) {
    try {
        fs.writeFileSync(filePath, newData);
        console.log(`Файл ${filePath} успешно обновлен (синхронно)`);
        return true;
    } catch (error) {
        console.error(`Ошибка обновления файла ${filePath}:`, error.message);
        return false;
    }
}
function clearFileSync(filePath) {
    try {
        fs.writeFileSync(filePath, '');
        console.log(`Файл ${filePath} успешно очищен (синхронно)`);
        return true;
    } catch (error) {
        console.error(`Ошибка очистки файла ${filePath}:`, error.message);
        return false;
    }
}
function cleanFileSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Удаляем все цифры
        content = content.replace(/\d/g, '');
        
        // Переводим все большие буквы в маленькие
        content = content.toLowerCase();
        
        fs.writeFileSync(filePath, content);
        console.log(`Файл ${filePath} успешно очищен от шума (синхронно)`);
        return true;
    } catch (error) {
        console.error(`Ошибка очистки файла ${filePath}:`, error.message);
        return false;
    }
}
function copyFileSync(sourcePath, destPath) {
    try {
        const content = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(destPath, content);
        console.log(`Файл скопирован из ${sourcePath} в ${destPath} (синхронно)`);
        return true;
    } catch (error) {
        console.error(`Ошибка копирования файла:`, error.message);
        return false;
    }
}
function createDirSync(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`Папка ${dirPath} создана (синхронно)`);
        } else {
            console.log(`Папка ${dirPath} уже существует`);
        }
        return true;
    } catch (error) {
        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}
function removeDirSync(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true, force: true });
            console.log(`Папка ${dirPath} удалена (синхронно)`);
        } else {
            console.log(`Папка ${dirPath} не существует`);
        }
        return true;
    } catch (error) {
        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}
function getAllFilesSync(rootDir = process.cwd()) {
    const filesList = [];
    const ignoreDirs = ['node_modules', '.git', '.vscode', 'dist', 'build'];
    
    function scanDirectory(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                if (!ignoreDirs.includes(item)) {
                    scanDirectory(fullPath);
                }
            } else {
                filesList.push(fullPath);
            }
        }
    }
    
    try {
        scanDirectory(rootDir);
        console.log(`Найдено ${filesList.length} файлов (синхронно)`);
        return filesList;
    } catch (error) {
        console.error('Ошибка поиска файлов:', error.message);
        return [];
    }
}
function cleanProjectSync(rootDir = process.cwd()) {
    const ignoreDirs = ['node_modules', '.git', '.vscode'];
    const ignoreFiles = ['.env', '.gitignore', 'package.json', 'package-lock.json'];
    
    function cleanDirectory(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            if (ignoreDirs.includes(item) || ignoreFiles.includes(item)) {
                continue;
            }
            
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                cleanDirectory(fullPath);
                try {
                    fs.rmSync(fullPath, { recursive: true, force: true });
                    console.log(`Удалена папка: ${fullPath}`);
                } catch (error) {
                    console.error(`Ошибка удаления папки ${fullPath}:`, error.message);
                }
            } else {
                try {
                    fs.unlinkSync(fullPath);
                    console.log(`Удален файл: ${fullPath}`);
                } catch (error) {
                    console.error(`Ошибка удаления файла ${fullPath}:`, error.message);
                }
            }
        }
    }
    
    try {
        console.log('Начинаю очистку проекта (синхронно)...');
        cleanDirectory(rootDir);
        console.log('Очистка проекта завершена');
        return true;
    } catch (error) {
        console.error('Ошибка очистки проекта:', error.message);
        return false;
    }
}
async function writeFileAsync(filePath, data) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, data, 'utf8', (error) => {
            if (error) {
                console.error(`Ошибка записи файла ${filePath}:`, error.message);
                reject(error);
            } else {
                console.log(`Файл ${filePath} успешно записан (асинхронно)`);
                resolve(true);
            }
        });
    });
}
async function readFileAsync(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (error, data) => {
            if (error) {
                console.error(`Ошибка чтения файла ${filePath}:`, error.message);
                reject(error);
            } else {
                console.log(`Файл ${filePath} успешно прочитан (асинхронно)`);
                resolve(data);
            }
        });
    });
}
async function updateFileAsync(filePath, newData) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, newData, 'utf8', (error) => {
            if (error) {
                console.error(`Ошибка обновления файла ${filePath}:`, error.message);
                reject(error);
            } else {
                console.log(`Файл ${filePath} успешно обновлен (асинхронно)`);
                resolve(true);
            }
        });
    });
}
async function clearFileAsync(filePath) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, '', 'utf8', (error) => {
            if (error) {
                console.error(`Ошибка очистки файла ${filePath}:`, error.message);
                reject(error);
            } else {
                console.log(`Файл ${filePath} успешно очищен (асинхронно)`);
                resolve(true);
            }
        });
    });
}
async function cleanFileAsync(filePath) {
    return new Promise(async (resolve, reject) => {
        try {
            const content = await readFileAsync(filePath);
            let cleanedContent = content.replace(/\d/g, '').toLowerCase();
            
            fs.writeFile(filePath, cleanedContent, 'utf8', (error) => {
                if (error) {
                    console.error(`Ошибка очистки файла ${filePath}:`, error.message);
                    reject(error);
                } else {
                    console.log(`Файл ${filePath} успешно очищен от шума (асинхронно)`);
                    resolve(true);
                }
            });
        } catch (error) {
            reject(error);
        }
    });
}
async function copyFileAsync(sourcePath, destPath) {
    return new Promise((resolve, reject) => {
        fs.copyFile(sourcePath, destPath, (error) => {
            if (error) {
                console.error(`Ошибка копирования файла:`, error.message);
                reject(error);
            } else {
                console.log(`Файл скопирован из ${sourcePath} в ${destPath} (асинхронно)`);
                resolve(true);
            }
        });
    });
}
async function createDirAsync(dirPath) {
    return new Promise((resolve, reject) => {
        fs.access(dirPath, fs.constants.F_OK, (error) => {
            if (error) {
                fs.mkdir(dirPath, { recursive: true }, (error) => {
                    if (error) {
                        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
                        reject(error);
                    } else {
                        console.log(`Папка ${dirPath} создана (асинхронно)`);
                        resolve(true);
                    }
                });
            } else {
                console.log(`Папка ${dirPath} уже существует`);
                resolve(true);
            }
        });
    });
}
async function removeDirAsync(dirPath) {
    return new Promise((resolve, reject) => {
        fs.access(dirPath, fs.constants.F_OK, (error) => {
            if (error) {
                console.log(`Папка ${dirPath} не существует`);
                resolve(true);
            } else {
                fs.rm(dirPath, { recursive: true, force: true }, (error) => {
                    if (error) {
                        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
                        reject(error);
                    } else {
                        console.log(`Папка ${dirPath} удалена (асинхронно)`);
                        resolve(true);
                    }
                });
            }
        });
    });
}
module.exports = {
    // Синхронные функции
    writeFileSync,
    readFileSync,
    updateFileSync,
    clearFileSync,
    cleanFileSync,
    copyFileSync,
    createDirSync,
    removeDirSync,
    getAllFilesSync,
    cleanProjectSync,
    
    // Асинхронные функции
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    clearFileAsync,
    cleanFileAsync,
    copyFileAsync,
    createDirAsync,
    removeDirAsync
};