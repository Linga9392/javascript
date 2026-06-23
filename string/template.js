function render(template, data) {
    let result = template;

    
    let parts = template.split(/{{|}}/); 

    result = "";
    for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 1) { 
            let key = parts[i].trim();
            result += data[key] !== undefined ? data[key] : `[missing:${key}]`;
        } else { 
            result += parts[i];
        }
    }
    return result;
}

console.log(render('Hello {{name}}, {{count}} msgs', { name: 'Shannu', count: 9 }));
l