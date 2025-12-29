const bcrypt = require('bcrypt');

async function testBcrypt() {
    console.log('=== Тестирование bcrypt ===\n');
    
    const passwords = [
        'password1', 'password2', 'password3', 'password4', 'password5',
        'password6', 'password7', 'password8', 'password9', 'password10',
        'password11', 'password12', 'password13'
    ];
    
    const saltRounds = 10;
    const results = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const startTime = Date.now();
        const hash = await bcrypt.hash(passwords[i], saltRounds);
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        results.push({
            password: passwords[i],
            hash: hash.substring(0, 20) + '...',
            duration: duration
        });
        
        console.log(`Пароль ${i + 1}: ${duration}ms`);
    }
    
    console.log('\n=== Анализ результатов ===');
    console.log('Среднее время:', (results.reduce((sum, r) => sum + r.duration, 0) / results.length).toFixed(2), 'ms');
    console.log('Минимальное время:', Math.min(...results.map(r => r.duration)), 'ms');
    console.log('Максимальное время:', Math.max(...results.map(r => r.duration)), 'ms');
    
    console.log('\n=== Вывод ===');
    console.log('1. Время хеширования варьируется из-за различной сложности вычислений');
    console.log('2. Bcrypt использует соль (salt) для дополнительной безопасности');
    console.log('3. Каждое хеширование уникально даже для одинаковых паролей');
    console.log('4. Время может зависеть от загрузки процессора в момент выполнения');
}

testBcrypt().catch(console.error);