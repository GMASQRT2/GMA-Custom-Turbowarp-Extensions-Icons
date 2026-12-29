class UltraMathExtension {
  getInfo() {
    const icon = 'https://raw.githubusercontent.com/GMASQRT2/GMA-Custom-Turbowarp-Extensions-Icons/refs/heads/main/iconUltraMath.svg';

    return {
      id: 'ultramath',
      name: 'UltraMath',
      menuIconURI: icon,
      // colors
      color1: '#5c991f', // brightest
      color2: '#4d8019', // in between
      color3: '#3d6614', // darkest
      blocks: [
        {
          opcode: 'operation',
          blockType: Scratch.BlockType.REPORTER,
          text: '[a] [op] [b]',
          arguments: {
            a: {
              type: Scratch.ArgumentType.NUMBER
            },
            b: {
              type: Scratch.ArgumentType.NUMBER,
            },
            op: {
              type: Scratch.ArgumentType.STRING,
            }
          }
        },
        {
          opcode: 'exponentation',
          blockType: Scratch.BlockType.REPORTER,
          text: '[b] ^ [e]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            e: {
              type: Scratch.ArgumentType.NUMBER,
            }
          }
        },
        {
          opcode: 'tetration',
          blockType: Scratch.BlockType.REPORTER,
          text: '[b] ^^ [e]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            e: {
              type: Scratch.ArgumentType.NUMBER,
            }
          }
        },
        {
          opcode: 'pentation',
          blockType: Scratch.BlockType.REPORTER,
          text: '[b] ^^^ [e]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            e: {
              type: Scratch.ArgumentType.NUMBER,
            }
          }
        },
        {
          opcode: 'hexation',
          blockType: Scratch.BlockType.REPORTER,
          text: '[b] ^^^^ [e]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            e: {
              type: Scratch.ArgumentType.NUMBER,
            }
          }
        },
        {
          opcode: 'cuberoot',
          blockType: Scratch.BlockType.REPORTER,
          text: 'cbrt of [n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        '---',
        {
          opcode: 'factorial',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n]!',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'semifactorial',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n]!!',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'reciprocal',
          blockType: Scratch.BlockType.REPORTER,
          text: '1/[x]',
          arguments: {
            x: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'terminal',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n]?',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'polygonal',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Polygonal[s], [n]',
          arguments: {
            s: {
              type: Scratch.ArgumentType.NUMBER
            },
            n: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'gammaFunc',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Γ[z]',
          arguments: {
            z: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'betaFunc',
          blockType: Scratch.BlockType.REPORTER,
          text: 'B[x], [y]',
          arguments: {
            x: {
              type: Scratch.ArgumentType.NUMBER
            },
            y: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'sigmoid',
          blockType: Scratch.BlockType.REPORTER,
          text: 'σ[x]',
          arguments: {
            x: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        {
          opcode: 'digammaFunc',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Ϝ[z]',
          arguments: {
            z: {
              type: Scratch.ArgumentType.NUMBER
            }
          }
        },
        '---',
        {
          opcode: 'convertIntoXeY',
          blockType: Scratch.BlockType.REPORTER,
          text: 'convert [n] into scientific notation',
          arguments: {
            n: {
              type: Scratch.ArgumentType.STRING
            }
          }
        },
        {
          opcode: 'NaN',
          blockType: Scratch.BlockType.REPORTER,
          text: 'NaN',
          arguments: {
          }
        },
      ]
    };
  }

  NaN() {
    return NaN;
  }

  exponentation(args) {
    var base = args.b;
    var exponent = args.e;

    if (exponent < 1) {
        return NaN;
    }

    return Math.pow(base, exponent);
  }

  tetration(args) {
    var base = args.b;
    var exponent = args.e;
    var result = base;

    if (exponent < 1) {
        return NaN;
    }

    for (var i = 1; i < exponent; i++) {
      result = Math.pow(base, result);
    }
    return result;
  }

  pentation(args) {
    var base = args.b;
    var exponent = args.e;
    var result = base;

    if (exponent < 1) {
        return NaN;
    }

    for (var i = 1; i < exponent; i++) {
      result = this.tetration({b: base, e: result});
    }
    return result;
  }

  hexation(args) {
    var base = args.b;
    var exponent = args.e;
    var result = base;

    if (exponent < 1) {
        return NaN;
    }

    for (var i = 1; i < exponent; i++) {
      result = this.pentation({b: base, e: result});
    }
    return result;
  }

  operation(args) {
    var a = args.a;
    var b = args.b;
    var op = args.op;

    if (op === '+') {
      return a + b;
    } else if (op === '-') {
      return a - b;
    } else if (op === '*' || op === 'x' || op === '×') {
      return a * b;
    } else if (op === '/' || op === '÷') {
      return a / b;
    } else if (op === '//') {
      return Math.floor(a / b);
    } else if (op === '%' || op === 'mod') {
      return a % b;
    } else if (op === '^' || op === '**' || op === 'pow') {
      return this.exponentation({b: a, e: b});
    } else if (op === '^^') {
      return this.tetration({b: a, e: b});
    } else if (op === '^^^') {
      return this.pentation({b: a, e: b});
    } else if (op === '^^^^') {
      return this.hexation({b: a, e: b});
    } else if (op === 'root' || op === '√') {
      return this.exponentation({b: b, e: (1 / a)});
    } else {
      return NaN;
    }
  }

  cuberoot(args) {
    var n = args.n;

    return Math.cbrt(n);
  }

  factorial(args) {
    var n = args.n;
    var fact = 1;

    do {
        fact = fact * n;
        n--;
    }
    while (n > 0);

    var ans = fact;

    return ans;
  }

  semifactorial(args) {
    var n = args.n;
    
    var r = 1;
    for (var i = n; i >= 0; i -= 2) {
      if (i === 0 || i === 1) {
        return r;
      } else {
        r *= i;
      }
    }
    return r;
  }

  reciprocal(args) {
    var x = args.x;

    return 1 / x;
  }

  terminal(args) {
    var n = args.n;

    return (n * (n + 1)) / 2;
  }

  polygonal(args) {
    var s = args.s;
    var n = args.n;

    return (((s - 2) * Math.pow(n, 2)) - ((s - 4) * n)) / 2;
  }

  gammaFunc(args) {
    var z = args.z;
    var tau = 2 * Math.PI;

    return Math.sqrt(tau / z) * Math.pow(z / Math.E, z);
  }

  betaFunc(args) {
    var x = args.x;
    var y = args.y;

    return ((Math.sqrt(2 * Math.PI)) * ((Math.pow(x, x - 0.5)) * (Math.pow(y, y - 0.5) / ((Math.pow(x + y, x + y - 0.5))))));
  }

  sigmoid(args) {
    var x = args.x;
    return Math.exp(x) / (Math.exp(x) + 1);
  }

  digammaFunc(args) {
    var z = args.z;
    return Math.log(z) - (1 / (2 * z));
  }

  convertIntoXeY(args) {
    var n = args.n;
    n = n.toString();
    var digits = n.length;
    var e = digits - 1;

    var fD = '';
    var strRead = 0;
    if (n.charAt(0) === '-') {
      fD = n.charAt(1);
      strRead = 2;
    } else {
      fD = n.charAt(0);
      strRead = 1;
    }

    var rD = '';
    for (var i = 1; i < 17; i++) {
      rD = (rD + n.charAt(strRead));
      strRead++;
    }

    var ce = '';

    if (rD === '') {
      ce = fD;
    } else {
      ce = fD + '.' + rD;
    }

    if (n.charAt(0) !== '-') {
      return ce + 'e+' + e;
    } else {
      return '-' + ce + 'e+' + e;
    }
  }
}

Scratch.extensions.register(new UltraMathExtension());
