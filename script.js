
	// Declaração das variáveis respetivas ao ciclo e à nota
    let repetir;
	let nota;
	// Ciclo do...while para permitir ao utilizador introduzir um novo valor(não relacionado com o que pretendemos ensinar)
	do{
		nota=Number(prompt("Nota do teste:"));
		// Validação dos dados introduzidos não permitindo que o utilizador insira algo diferente dos números no intervalo de 0 a 20
		if(isNaN(nota))
			{alert("Por favor insira um número!")
		}
		else if(nota < 0 || nota > 20)
			{alert("Por favor insira um valor entre 0 e 20");
		}
		else if(nota >= 18)
			{alert("Teve Muito Bom");
		}
		else if(nota >= 14 && nota < 18)
			{alert("Teve Bom");
		}
		else if(nota >= 10 && nota < 14)
			{alert("Teve Suficiente");
		}
		else
			{alert("Foi Reprovado");
		}
		// Pergunta feita ao utilizador para determinar se o programa volta a perguntar a nota obtida
		repetir=confirm("Deseja inserir um novo valor?")
	} while (repetir);

