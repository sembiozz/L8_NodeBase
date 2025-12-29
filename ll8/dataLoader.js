const https = require('https');
async function fetchData(url) {
    const result = {
        data: null,
        isLoading: true,
        error: null
    };
    
    return new Promise((resolve) => {
        https.get(url, (response) => {
            let data = '';
            
            response.on('data', (chunk) => {
                data += chunk;
            });
            
            response.on('end', () => {
                result.isLoading = false;
                
                try {
                    result.data = JSON.parse(data);
                    resolve(result);
                } catch (error) {
                    result.error = 'Ошибка парсинга JSON';
                    resolve(result);
                }
            });
            
        }).on('error', (error) => {
            result.isLoading = false;
            result.error = error.message;
            resolve(result);
        });
        setTimeout(() => {
            if (result.isLoading) {
                result.isLoading = false;
                result.error = 'Таймаут запроса';
                resolve(result);
            }
        }, 10000);
    });
}
module.exports = {
    fetchData
};