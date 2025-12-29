const dataLoader = require('./dataLoader');
const stringSorter = require('./stringSorter');
const fsModule = require('./fsModule');
const path = require('path');

async function main() {
    console.log('=== Использование кастомных модулей ===\n');
    console.log('1. Загрузка пользователей с JSONPlaceholder...');
    const result = await dataLoader.fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (result.error) {
        console.error('Ошибка загрузки:', result.error);
        return;
    }
    
    console.log(`Загружено ${result.data.length} пользователей\n`);
    const names = result.data.map(user => user.name);
    console.log('2. Сортировка имен:');
    const sortedNames = stringSorter.sortStringsIgnoreSpaces([...names]);
    
    sortedNames.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
    console.log('\n3. Создание структуры папок и файлов...');
    
    const usersDir = path.join(__dirname, 'users');
    fsModule.createDirSync(usersDir);
    const namesContent = sortedNames.join('\n');
    const emailsContent = result.data
        .sort((a, b) => stringSorter.sortStringsIgnoreSpaces([a.name, b.name]).indexOf(a.name) - 
                       stringSorter.sortStringsIgnoreSpaces([a.name, b.name]).indexOf(b.name))
        .map(user => user.email)
        .join('\n');
    const namesFile = path.join(usersDir, 'names.txt');
    const emailsFile = path.join(usersDir, 'emails.txt');
    
    fsModule.writeFileSync(namesFile, namesContent);
    fsModule.writeFileSync(emailsFile, emailsContent);
    
    // Проверяем созданные файлы
    console.log('\n4. Проверка созданных файлов:');
    console.log('names.txt:');
    console.log(fsModule.readFileSync(namesFile));
    
    console.log('\nemails.txt:');
    console.log(fsModule.readFileSync(emailsFile));
    
    console.log('\n=== Выполнение завершено ===');
    console.log('Создана структура:');
    console.log('users/');
    console.log('  ├── names.txt');
    console.log('  └── emails.txt');
}
main().catch(console.error);