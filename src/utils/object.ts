export function flattenObject(
  obj: Record<string, any>,
  prefix = ''
): Record<string, any> {
  return Object.keys(obj).reduce((acc: Record<string, any>, k) => {
    const pre = prefix.length ? prefix + '.' : '';
    if (
      typeof obj[k] === 'object' &&
      obj[k] !== null &&
      !Array.isArray(obj[k])
    ) {
      Object.assign(acc, flattenObject(obj[k], pre + k));
    } else if (typeof obj[k] === 'string') {
      acc[pre + k] = obj[k];
    } else {
      // For non-string primitives, we keep them as is.
      acc[pre + k] = obj[k];
    }
    return acc;
  }, {});
}

export function unflattenObject(
  data: Record<string, any>
): Record<string, any> {
  const result: Record<string, any> = {};
  for (const i in data) {
    const keys = i.split('.');
    keys.reduce((acc, key, index) => {
      return acc[key] || (acc[key] = index === keys.length - 1 ? data[i] : {});
    }, result);
  }
  return result;
}
