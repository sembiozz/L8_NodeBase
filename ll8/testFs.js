const fsModule = require('./fsModule');
const path = require('path');

async function testFileOperations() {
    console.log('=== Тестирование файловых операций ===\n');
    const testDir = path.join(__dirname, 'test-files');
    const testFile = path.join(testDir, 'test.txt');
    const copyFile = path.join(testDir, 'copy.txt');
    console.log('1. Тест синхронных операций:');
    console.log('-'.repeat(50));
    fsModule.createDirSync(testDir);
    fsModule.writeFileSync(testFile, 'Hello World 123! ABC DEF');
    const content = fsModule.readFileSync(testFile);
    console.log('Содержимое файла:', content);
    fsModule.cleanFileSync(testFile);
    const cleanedContent = fsModule.readFileSync(testFile);
    console.log('Очищенное содержимое:', cleanedContent);
    fsModule.copyFileSync(testFile, copyFile);
    fsModule.updateFileSync(testFile, 'Новое содержимое файла');
    const allFiles = fsModule.getAllFilesSync(__dirname);
    console.log('\nНайденные файлы:', allFiles.length);
    fsModule.clearFileSync(testFile);
    fsModule.removeDirSync(testDir);
    console.log('\n2. Тест асинхронных операций:');
    console.log('-'.repeat(50));
    await fsModule.createDirAsync(testDir);
    await fsModule.writeFileAsync(testFile, 'Async Test 456! XYZ');
    await fsModule.cleanFileAsync(testFile);
    const asyncContent = await fsModule.readFileAsync(testFile);
    console.log('Асинхронно очищенное содержимое:', asyncContent);
    await fsModule.removeDirAsync(testDir);
    
    console.log('\n=== Тестирование завершено ===');
}
testFileOperations().catch(console.error);