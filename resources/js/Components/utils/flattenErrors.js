export default function flattenErrors(errors = {}) {
    const nested = {};
    for (const key in errors) {
        const [section, field] = key.split(".");
        if (!nested[section]) nested[section] = {};
        nested[section][field] = errors[key];
    }
    return nested;
}

// export default function flattenErrors(errors = {}) {
//     const result = {};
//     for (const [key, value] of Object.entries(errors)) {
//         const keys = key.split('.');
//         let current = result;
//         keys.forEach((k, i) => {
//             if (i === keys.length - 1) {
//                 current[k] = value;
//             } else {
//                 current[k] = current[k] || {};
//                 current = current[k];
//             }
//         });
//     }
//     return result;
// }
