class ExtraTrigonometryExtension {
  getInfo() {
    const icon = 'https://raw.githubusercontent.com/GMASQRT2/GMA-Custom-Turbowarp-Extensions-Icons/refs/heads/main/iconExtraTrigonometry.svg';

    return {
      id: 'extratrig',
      name: 'ExtraTrigonometry',
      menuIconURI: icon,
      // colors
      color1: '#12b86d', // brightest
      color2: '#0f9e5e', // in between
      color3: '#0d854f', // darkest
      blocks: [
        /*{
          // doesnt work :(
          opcode: 'findSASTriangle',
          blockType: Scratch.BlockType.REPORTER,
          text: 'find area of SAS triangle with side1 (a) = [a], side2 (b) = [b], and angle (C) = [ANGLE] in [UNIT]',
          arguments: {
            a: {
                type: Scratch.ArgumentType.NUMBER
            },
            b: {
                type: Scratch.ArgumentType.NUMBER
            },
            ANGLE: {
                type: Scratch.ArgumentType.NUMBER
            },
            UNIT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'deg'
            },
          }
        }*/,
        {
          opcode: 'doTrigFunction',
          blockType: Scratch.BlockType.REPORTER,
          text: 'do trigonometric function [FUNC] with θ = [THETA] in [UNIT]',
          arguments: {
            FUNC: {
                type: Scratch.ArgumentType.STRING
            },
            THETA: {
                type: Scratch.ArgumentType.NUMBER
            },
            UNIT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'deg'
            },
          }
        },
        {
          opcode: 'doHypTrigFunction',
          blockType: Scratch.BlockType.REPORTER,
          text: 'do hyperbolic trigonometric function [FUNC] with θ = [THETA] in [UNIT]',
          arguments: {
            FUNC: {
                type: Scratch.ArgumentType.STRING
            },
            THETA: {
                type: Scratch.ArgumentType.NUMBER
            },
            UNIT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'deg'
            },
          }
        },
        {
          opcode: 'doArcTrigFunction',
          blockType: Scratch.BlockType.REPORTER,
          text: 'do inverse trigonometric function [FUNC] with θ = [THETA] in [UNIT]',
          arguments: {
            FUNC: {
              type: Scratch.ArgumentType.STRING
            },
            THETA: {
                type: Scratch.ArgumentType.NUMBER
            },
            UNIT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'deg'
            },
          }
        },
        {
          opcode: 'doArcHypTrigFunction',
          blockType: Scratch.BlockType.REPORTER,
          text: 'do inverse hyperbolic trigonometric function [FUNC] with θ = [THETA] in [UNIT]',
          arguments: {
            FUNC: {
                type: Scratch.ArgumentType.STRING
            },
            THETA: {
                type: Scratch.ArgumentType.NUMBER
            },
            UNIT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'deg'
            },
          }
        }
      ]
    };
  }

  findSASTriangle(args) {
    var a = args.a;
    var b = args.b;
    var C = null
    if (args.UNIT === 'degrees' || args.UNIT === 'deg' || args.UNIT === 'd' || args.UNIT === '°') {
        C = args.THETA * (Math.PI / 180);
    } else if (args.UNIT === 'radians' || args.UNIT === 'rad' || args.UNIT === 'r') {
        C = args.THETA;
    } else if (args.UNIT === 'gradians' || args.UNIT === 'grad' || args.UNIT === 'g') {
        C = args.THETA * (Math.PI / 200);
    } else {
        // default to degrees
        C = args.THETA * (Math.PI / 180);
    }

    return 0.5 * a * b * Math.sin(C);
  }

  doTrigFunction(args) {
    var θ = null
    if (args.UNIT === 'degrees' || args.UNIT === 'deg' || args.UNIT === 'd' || args.UNIT === '°') {
        θ = args.THETA * (Math.PI / 180);
    } else if (args.UNIT === 'radians' || args.UNIT === 'rad' || args.UNIT === 'r') {
        θ = args.THETA;
    } else if (args.UNIT === 'gradians' || args.UNIT === 'grad' || args.UNIT === 'g') {
        θ = args.THETA * (Math.PI / 200);
    } else {
        // default to degrees
        θ = args.THETA * (Math.PI / 180);
    }

    if (args.FUNC === 'sine' || args.FUNC === 'sin') {
        return Math.sin(θ);
    } else if (args.FUNC === 'cosine' || args.FUNC === 'cos') {
        return Math.cos(θ);
    } else if (args.FUNC === 'tangent' || args.FUNC === 'tan') {
        return Math.tan(θ);
    } else if (args.FUNC === 'secant' || args.FUNC === 'sec') {
        return 1 / Math.cos(θ);
    } else if (args.FUNC === 'cosecant' || args.FUNC === 'csc') {
        return 1 / Math.sin(θ);
    } else if (args.FUNC === 'cotangent' || args.FUNC === 'cot') {
        return 1 / Math.tan(θ);
    } else if (args.FUNC === 'versine' || args.FUNC === 'versin' || args.FUNC === 'vers' || args.FUNC === 'siv') {
        return 1 - Math.cos(θ);
    } else if (args.FUNC === 'coversine' || args.FUNC === 'cosiv' || args.FUNC === 'cvs') {
        return 1 - Math.sin(θ);
    } else if (args.FUNC === 'vercosine' || args.FUNC === 'vercos' || args.FUNC === 'vcs') {
        return 1 + Math.cos(θ);
    } else if (args.FUNC === 'haversine' || args.FUNC === 'hav') {
        return (1 - Math.cos(θ)) / 2;
    } else if (args.FUNC === 'exsecant' || args.FUNC === 'exsec') {
        return (1 / Math.cos(θ)) - 1;
    } else if (args.FUNC === 'excosecant' || args.FUNC === 'excsc') {
        return (1 / Math.sin(θ)) - 1;
    } else if (args.FUNC === 'chord' || args.FUNC === 'crd') {
        return 2 * (Math.sin(θ / 2));
    } else if (args.FUNC === 'cas') {
        return Math.sin(θ) + Math.cos(θ);
    } else if (args.FUNC === 'cis') {
        return Math.cos(θ) + (1 * Math.sin(θ));
    } else {
        return 'Invalid Function!';
    }
  }

  doHypTrigFunction(args) {
    var θ = null
    if (args.UNIT === 'degrees' || args.UNIT === 'deg' || args.UNIT === 'd' || args.UNIT === '°') {
        θ = args.THETA * (Math.PI / 180);
    } else if (args.UNIT === 'radians' || args.UNIT === 'rad' || args.UNIT === 'r') {
        θ = args.THETA;
    } else if (args.UNIT === 'gradians' || args.UNIT === 'grad' || args.UNIT === 'g') {
        θ = args.THETA * (Math.PI / 200);
    } else {
        // default to degrees
        θ = args.THETA * (Math.PI / 180);
    }

    if (args.FUNC === 'hyperbolic sine' || args.FUNC === 'sinh') {
        return Math.sinh(θ);
    } else if (args.FUNC === 'hyperbolic cosine' || args.FUNC === 'cosh') {
        return Math.cosh(θ);
    } else if (args.FUNC === 'hyperbolic tangent' || args.FUNC === 'tanh') {
        return Math.tanh(θ);
    } else if (args.FUNC === 'hyperbolic secant' || args.FUNC === 'sech') {
        return 1 / Math.cosh(θ);
    } else if (args.FUNC === 'hyperbolic cosecant' || args.FUNC === 'csch') {
        return 1 / Math.sinh(θ);
    } else if (args.FUNC === 'hyperbolic cotangent' || args.FUNC === 'coth') {
        return 1 / Math.tanh(θ);
    } else if (args.FUNC === 'hyperbolic versine' || args.FUNC === 'versinh' || args.FUNC === 'versh' || args.FUNC === 'sivh') {
        return Math.cosh(θ) - 1;
    } else if (args.FUNC === 'hyperbolic coversine' || args.FUNC === 'cosivh' || args.FUNC === 'cvsh') {
        return Math.sinh(θ) - 1;
    } else if (args.FUNC === 'hyperbolic vercosine' || args.FUNC === 'vercosh' || args.FUNC === 'vcsh') {
        return 1 + Math.cosh(θ);
    } else if (args.FUNC === 'hyperbolic haversine' || args.FUNC === 'hhav' || args.FUNC === 'havh') {
        return (Math.cosh(θ) - 1) / 2;
    } else {
        return 'Invalid Function!';
    }

  }

  doArcTrigFunction(args) {
    var θ = null
    if (args.UNIT === 'degrees' || args.UNIT === 'deg' || args.UNIT === 'd' || args.UNIT === '°') {
        θ = args.THETA * (Math.PI / 180);
    } else if (args.UNIT === 'radians' || args.UNIT === 'rad' || args.UNIT === 'r') {
        θ = args.THETA;
    } else if (args.UNIT === 'gradians' || args.UNIT === 'grad' || args.UNIT === 'g') {
        θ = args.THETA * (Math.PI / 200);
    } else {
        // default to degrees
        θ = args.THETA * (Math.PI / 180);
    }

    if (args.FUNC === 'arcsine' || args.FUNC === 'asin') {
        return Math.asin(θ);
    } else if (args.FUNC === 'arccosine' || args.FUNC === 'acos') {
        return Math.acos(θ);
    } else if (args.FUNC === 'arctangent' || args.FUNC === 'atan') {
        return Math.atan(θ);
    } else if (args.FUNC === 'arcsecant' || args.FUNC === 'asec') {
        return Math.acos(1 / θ);
    } else if (args.FUNC === 'arccosecant' || args.FUNC === 'acsc') {
        return Math.asin(1 / θ);
    } else if (args.FUNC === 'arccotangent' || args.FUNC === 'acot') {
        return 90 - Math.atan(θ);
    } else if (args.FUNC === 'arcversine' || args.FUNC === 'arcversin' || args.FUNC === 'aver') {
        return Math.acos(1 - θ);
    } else if (args.FUNC === 'arcvercosine' || args.FUNC === 'arcvercos' || args.FUNC === 'avcs') {
        return Math.acos(θ - 1);
    } else if (args.FUNC === 'arccoversine' || args.FUNC === 'arccoversin' || args.FUNC === 'acvs') {
        return Math.asin(1 - θ);
    } else if (args.FUNC === 'arccovercosine' || args.FUNC === 'arccovercos' || args.FUNC === 'acvc') {
        return Math.asin(θ - 1);
    } else if (args.FUNC === 'archaversine' || args.FUNC === 'archaversin' || args.FUNC === 'ahav') {
        return Math.acos(1 - (2 * θ));
    } else if (args.FUNC === 'archavercosine' || args.FUNC === 'archavercos' || args.FUNC === 'ahvc') {
        return Math.acos((2 * θ) - 1);
    } else if (args.FUNC === 'archacoversine' || args.FUNC === 'archacoversin' || args.FUNC === 'ahcv') {
        return Math.asin(1 - (2 * θ));
    } else if (args.FUNC === 'archacovercosine' || args.FUNC === 'archacovercos' || args.FUNC === 'ahcc') {
        return Math.asin((2 * θ) - 1);
    } else {
        return 'Invalid Function!';
    }



  }

  doArcHypTrigFunction(args) {
    var θ = null
    if (args.UNIT === 'degrees' || args.UNIT === 'deg' || args.UNIT === 'd' || args.UNIT === '°') {
        θ = args.THETA * (Math.PI / 180);
    } else if (args.UNIT === 'radians' || args.UNIT === 'rad' || args.UNIT === 'r') {
        θ = args.THETA;
    } else if (args.UNIT === 'gradians' || args.UNIT === 'grad' || args.UNIT === 'g') {
        θ = args.THETA * (Math.PI / 200);
    } else {
        // default to degrees
        θ = args.THETA * (Math.PI / 180);
    }

    if (args.FUNC === 'arc hyperbolic sine' || args.FUNC === 'asinh') {
        return Math.log(θ + Math.sqrt(Math.pow(θ, 2) + 1));
    } else if (args.FUNC === 'arc hyperbolic cosine' || args.FUNC === 'acosh') {
        return Math.log(θ + Math.sqrt(Math.pow(θ, 2) - 1));
    } else if (args.FUNC === 'arc hyperbolic tangent' || args.FUNC === 'atanh') {
        return 0.5 * Math.log((1 + θ) / (1 - θ));
    } else if (args.FUNC === 'arc hyperbolic secant' || args.FUNC === 'asech') {
        return Math.log((1/θ) + Math.sqrt((1/Math.pow(θ, 2)) - 1));
    } else if (args.FUNC === 'arc hyperbolic cosecant' || args.FUNC === 'acsch') {
        return Math.log((1/θ) + Math.sqrt((1/Math.pow(θ, 2)) + 1));
    } else if (args.FUNC === 'arc hyperbolic cotangent' || args.FUNC === 'acoth') {
        return 0.5 * Math.log((θ + 1) / (θ - 1));
    } else {
        return 'Invalid Function!';
    }

  }
}
Scratch.extensions.register(new ExtraTrigonometryExtension());
