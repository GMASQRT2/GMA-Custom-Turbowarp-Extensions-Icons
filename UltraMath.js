class NaturalNumbers {
  getInfo() {
    const icon = 'https://raw.githubusercontent.com/GMASQRT2/GMA-Custom-Turbowarp-Extensions-Icons/refs/heads/main/iconNaturalNumbers.svg';

    return {
      id: 'naturalNumbers',
      name: 'NaturalNumbers',
      menuIconURI: icon,
      //colors
      color1: '#3347ff', // brightest
      color2: '#2e40e5', // in between
      color3: '#2939cc', // darkest
      blocks: [
        '---',
        'Powers and related numbers', // how to make this show in the extension
        {
          opcode: 'powerOfTwo',
          blockType: Scratch.BlockType.REPORTER,
          text: '2 ^ [n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'powerOfThree',
          blockType: Scratch.BlockType.REPORTER,
          text: '3 ^ [n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'powerOfTen',
          blockType: Scratch.BlockType.REPORTER,
          text: '10 ^ [n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'squared',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 2',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'cubed',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 3',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'fourthPower',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 4',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'fifthPower',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 5',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'seventhPower',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 7',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'eighthPower',
          blockType: Scratch.BlockType.REPORTER,
          text: '[n] ^ 8',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'perfectPower',
          blockType: Scratch.BlockType.REPORTER,
          text: 'PerfectPower[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        // powerful and prime power are too complex
        '---',
        'Of the form a * 2^b ± 1',
        {
          opcode: 'cunninghamNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Cunningham[b], [n]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'cullenNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Cullen[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'doubleMNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Double Mersenne[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'fermatNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Fermat[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'mersenneNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Mersenne[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        /*{
          // complicated for me :(
          opcode: 'prothNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Proth[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },*/
        {
          opcode: 'thabitNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Thabit[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'woodallNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Woodall[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        '---',
        'Other polynomial numbers',
        {
          opcode: 'hilbertNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Hilbert[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        // idoneal numbers when
        {
          opcode: 'leylandNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Leyland[x], [y]',
          arguments: {
            x: {
              type: Scratch.ArgumentType.NUMBER
            },
            y: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'loschianNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Löschian[x], [y]',
          arguments: {
            x: {
              type: Scratch.ArgumentType.NUMBER
            },
            y: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'williamsNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Williams[b], [n]',
          arguments: {
            b: {
              type: Scratch.ArgumentType.NUMBER
            },
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        '---',
        'Recursively defined numbers',
        {
          opcode: 'fibonacci',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Fibonacci[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        /*{
          // broke
          opcode: 'knacci',
          blockType: Scratch.BlockType.REPORTER,
          text: 'k-nacci[k], [n]',
          arguments: {
            k: {
              type: Scratch.ArgumentType.NUMBER
            },
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },*/
        {
          opcode: 'jacobsthal',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Jacobsthal[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'leonardo',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Leonardo[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'lucas',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Lucas[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'narayana',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Narayana[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'padovan',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Padovan[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'pell',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Pell[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'perrin',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Perrin[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'graham',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Graham[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        '---',
        'Possessing a specific set of other numbers',
        /*{
          opcode: 'amenable',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Amenable[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        '---',
        'Expressible via specific sums',
        {
          opcode: 'politeNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Polite[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },
        {
          opcode: 'practicalNum',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Practical[n]',
          arguments: {
            n: {
              type: Scratch.ArgumentType.NUMBER
            },
          }
        },*/
      ]
    };
  }

  powerOfTwo(args) {
    var n = args.n;

    return Math.pow(2, n);
  }

  powerOfThree(args) {
    var n = args.n;

    return Math.pow(3, n);
  }

  powerOfTen(args) {
    var n = args.n;

    return Math.pow(10, n);
  }

  squared(args) {
    var n = args.n;

    return Math.pow(n, 2);
  }

  cubed(args) {
    var n = args.n;

    return Math.pow(n, 3);
  }

  fourthPower(args) {
    var n = args.n;

    return Math.pow(n, 4);
  }

  fifthPower(args) {
    var n = args.n;

    return Math.pow(n, 5);
  }

  sixthPower(args) {
    var n = args.n;

    return Math.pow(n, 6);
  }

  seventhPower(args) {
    var n = args.n;

    return Math.pow(n, 7);
  }

  eighthPower(args) {
    var n = args.n;

    return Math.pow(n, 8);
  }

  perfectPower(args) { // ai assisted since im not that good at complicated stuff like this
    var n = args.n;

    const values = new Set();

    for (let a = 2; a <= 200; a++) {
      for (let b = 2; b <= 20; b++) {
        values.add(Math.pow(a, b));
      }
    }

    const ar = [ ... values].sort((x, y) => x - y);

    return ar[n - 1];
  }

  

  cunninghamNum(args) {
    var b = args.b;
    var n = args.n;

    var k = 2;

    for (let i = 0; i < n; i++) {
      b = k === 1 ? 2 * b + 1 : 2 * b - 1;
    }
    return b;
  }

  cullenNum(args) {
    var n = args.n;

    return n * Math.pow(2, n) + 1;
  }

  doubleMNum(args) {
    var n = args.n;

    return Math.pow(2, Math.pow(2, n) - 1) - 1;
  }

  fermatNum(args) {
    var n = args.n;

    return Math.pow(2, Math.pow(2, n)) + 1;
  }

  mersenneNum(args) {
    var n = args.n;

    return Math.pow(2, n) - 1;
  }

  thabitNum(args) {
    var n = args.n;

    return 3 * Math.pow(2, n) - 1;
  }

  woodallNum(args) {
    var n = args.n;

    return n * Math.pow(2, n) - 1;
  }



  hilbertNum(args) {
    var n = args.n;

    return (4*n) + 1;
  }

  // idoneal numbers was supposed to be here

  leylandNum(args) {
    var x = args.x;
    var y = args.y;

    return Math.pow(x, y) + Math.pow(y, x);
  }

  loschianNum(args) {
    var x = args.x;
    var y = args.y;

    return Math.pow(x, 2) + (x*y) + Math.pow(y, 2);
  }

  // lucky euler numbers was supposed to be here

  williamsNum(args) {
    var b = args.b;
    var n = args.n;

    return (b - 1) * Math.pow(b, n) - 1;
  }



  fibonacci(args) {
    var N = Math.round(args.n);

    if (N < 2) {
      return N;
    } 
    return this.fibonacci({n: N-1}) + this.fibonacci({n: N-2});
  }

  /*knacci(args) {
    var k = args.k;
    var N = args.n;

    var seed;

    if (!seed) {
      seed = Array(k).fill(0);
      seed[k - 1] = 1;
    }

    if (N <= k) {
      return seed[N - 1];
    }

    let s = 0;
    for (let i = 1; i <= k; i++) {
      sum += this.knacci(k, n - i);
    }
    return s;
  }*/

  jacobsthal(args) {
    var N = Math.round(args.n);

    if (N < 2) {
      return N;
    } 
    return this.jacobsthal({n: N-1}) + (2 * this.jacobsthal({n: N-2}));
  }

  leonardo(args) {
    var N = Math.round(args.n);

    if (N < 2) {
      return N;
    } 
    return this.leonardo({n: N-1}) + (this.leonardo({n: N-2}) + 1);
  }

  lucas(args) {
    var N = Math.round(args.n);

    if (N === 0) {
      return 2;
    } 
    if (N === 1) {
      return 1;
    } 
    return this.lucas({n: N-1}) + this.lucas({n: N-2});
  }

  narayana(args) {
    var N = Math.round(args.n);

    if (N < 2) {
      return N;
    } 
    return this.narayana({n: N-1}) + this.narayana({n: N-3});
  }

  padovan(args) {
    var N = Math.round(args.n);

    if (N < 2) {
      return N;
    } 
    return this.padovan({n: N-2}) + this.padovan({n: N-3});
  }

  pell(args) {
    var N = Math.round(args.n);

    if (N <= 0) {
      return 0;
    } else if (N === 1) {
      return 1;
    }
    return (2 * this.pell({n: N-1})) + this.pell({n: N-2});
  }

  perrin(args) {
    var N = Math.round(args.n);

    if (N === 0) {
      return 3;
    } 
    if (N === 1) {
      return 0;
    } 
    if (N === 2) {
      return 2;
    } 
    return (2 * this.perrin({n: N-2})) + this.perrin({n: N-3});
  }

  graham(args) {
    var N = Math.round(args.n);
    if (N === -1) {
      return undefined
    } else if (N === 0) {
      return 4;
    } else {
      // hard coded to return inf since g1 is already larger than 2^1024
      return Infinity;
    }
  }



  // Nonhypotenuse Numbers was supposed to be here

  politeNum(args) {
    var n = args.n;

    return n + Math.floor(Math.log2(n + 1));
  }

  practicalNum(args) {
    var n = args.n;

    function isPractical(x) {
      const d = [];
      for (let i = 1; i * i <= x; i++) {
        if (x % i === 0) {
          d.push(i)
          if (i != x / i) {
            d.push(x / i);
          }
        }
      }
      d.sort((a,b) => a - b);

      let s = 1;
      for (let i = 1; i < d.length; i++) {
        if (d[i] > s + 1) {
          return false;
        }
        s += d[i];
      }
      return true;
    }

    let c = 0;
    let x = 1;

    while (true) {
      if (isPractical(x)) {
        c++;
        if (c === n) {
          return x;
        }
      }
      x++;
    }
  }
}

Scratch.extensions.register(new NaturalNumbers());
