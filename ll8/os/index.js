const os = require('os');
require('dotenv').config();
function getOSInfo() {
    if (process.env.MODE !== 'admin' && process.env.MODE !== 'user') {
        console.log('Доступ запрещен. Проверьте переменную MODE в .env файле');
        return;
    }
    
    console.log('=== Информация об операционной системе ===');
    console.log('Платформа:', os.platform());
    console.log('Архитектура:', os.arch());
    console.log('Версия ОС:', os.version());
    console.log('Тип ОС:', os.type());
    console.log('Имя хоста:', os.hostname());
    console.log('Главная директория:', os.homedir());
    console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log('Общая память:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log('Процессор:', os.cpus()[0].model);
    console.log('Количество ядер:', os.cpus().length);
    const networkInterfaces = os.networkInterfaces();
    console.log('\nСетевые интерфейсы:');
    for (const [interfaceName, interfaces] of Object.entries(networkInterfaces)) {
        console.log(`  ${interfaceName}:`);
        interfaces.forEach(iface => {
            if (iface.family === 'IPv4' && !iface.internal) {
                console.log(`    IPv4: ${iface.address}`);
            }
        });
    }
    console.log('============================================');
}

function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(`Свободная память: ${freeMemoryGB.toFixed(2)} GB`);
    
    if (freeMemoryGB > 4) {
        console.log('✅ Свободной памяти больше 4GB');
        return true;
    } else {
        console.log('❌ Свободной памяти меньше 4GB');
        return false;
    }
}
function checkAccessMode() {
    if (process.env.MODE === 'admin' || process.env.MODE === 'user') {
        console.log(`Режим доступа: ${process.env.MODE}`);
        return true;
    } else {
        console.log('Неизвестный режим доступа');
        return false;
    }
}
module.exports = {
    getOSInfo,
    checkFreeMemory,
    checkAccessMode
};
if (require.main === module) {
    console.log('=== Тестирование модуля OS ===');
    
    if (checkAccessMode()) {
        getOSInfo();
        checkFreeMemory();
    }
}