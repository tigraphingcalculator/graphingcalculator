type Expression = (x: number) => number;
const functions = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt,
  abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp,
};

export function compileExpression(input: string): Expression {
  const source = input.toLowerCase().replace(/^\s*y\s*=\s*/, '')
    .replace(/\s+/g, '').replaceAll('−', '-').replaceAll('π', 'pi')
    .replaceAll('×', '*').replaceAll('÷', '/');
  if (!source || source.length > 180) throw new Error('Enter an expression of up to 180 characters.');
  const tokens = source.match(/(?:\d+(?:\.\d*)?|\.\d+)|[a-z]+|[()+*/^-]/g) ?? [];
  if (tokens.join('') !== source) throw new Error('Use numbers, x, and supported math operators.');
  let i = 0;
  const take = (token: string) => tokens[i] === token && !!++i;

  function atom(): Expression {
    if (take('(')) {
      const value = sum();
      if (!take(')')) throw new Error('Close each opening parenthesis.');
      return value;
    }
    const token = tokens[i++];
    if (token === 'x') return (x) => x;
    if (token === 'pi') return () => Math.PI;
    if (token === 'e') return () => Math.E;
    if (/^(?:\d|\.\d)/.test(token ?? '')) return () => Number(token);
    if (Object.hasOwn(functions, token) && tokens[i] === '(') {
      const fn = functions[token as keyof typeof functions];
      const value = atom();
      return (x) => fn(value(x));
    }
    throw new Error('Enter a number, x, or a function such as sin(x).');
  }
  function factor(): Expression {
    if (take('-')) { const next = factor(); return (x) => -next(x); }
    if (take('+')) return factor();
    const base = atom();
    if (!take('^')) return base;
    const exponent = factor();
    return (x) => base(x) ** exponent(x);
  }
  function product(): Expression {
    let value = factor();
    while (tokens[i] === '*' || tokens[i] === '/' || /^[a-z\d.(]/.test(tokens[i] ?? '')) {
      const operator = tokens[i] === '*' || tokens[i] === '/' ? tokens[i++] : '*';
      const left = value;
      const right = factor();
      value = operator === '/' ? (x) => left(x) / right(x) : (x) => left(x) * right(x);
    }
    return value;
  }
  function sum(): Expression {
    let value = product();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const operator = tokens[i++];
      const left = value;
      const right = product();
      value = operator === '+' ? (x) => left(x) + right(x) : (x) => left(x) - right(x);
    }
    return value;
  }
  const result = sum();
  if (i !== tokens.length) throw new Error('Check the expression for an extra parenthesis.');
  return result;
}
