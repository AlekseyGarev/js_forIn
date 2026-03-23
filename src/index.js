function orderByProps(obj, sortOrder) {
    const result = [];

    for (const key of sortOrder) {
        if (key in obj) {
            result.push({ key: key, value: obj[key] });
        }
    }

    const otherKeys = [];
    for (const key in obj) {
        if (!sortOrder.includes(key)) {
            otherKeys.push(key);
        }
    }

    otherKeys.sort();

    for (const key of otherKeys) {
        result.push({ key: key, value: obj[key] });
    }

    return result;
}

module.exports = orderByProps;