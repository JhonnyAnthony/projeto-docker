<strong>Qual a diferença entre imagem e container?</strong> <br>
R.: Container é a caixa que armazena as imagens, nela ficam distribuidas uma ou mais imagens para conseguir executar a aplicação, já a imagem é o arquivo que contém o código da aplicação, bibliotecas e dependências necessárias para executar a aplicação. <br>

<strong>Qual processo está executando dentro do container?</strong> <br>
R.: O processo que está executando dentro do container é o servidor Node.js, que está rodando a aplicação web definida no arquivo server.js. <br>

<strong>O container possui kernel próprio? Justifique.</strong> <br>
R.: Não, o container não possui kernel próprio. Ele compartilha o kernel do sistema operacional do host, o que permite que ele seja mais leve e rápido em comparação com máquinas virtuais, que possuem seu próprio kernel. <br>

<strong>Qual recurso foi limitado na sua infraestrutura?</strong> <br>
R.: O recurso que foi limitado na sua infraestrutura foi a memória (mem_limit). <br>

<strong>Qual a finalidade do volume Docker utilizado?</strong> <br>
R.: A finalidade do volume Docker utilizado é persistir os dados do banco de dados MySQL, garantindo que os dados não sejam perdidos quando o container for encerrado ou removido. <br>

<strong>Qual a finalidade da rede Docker criada?</strong> <br>
R.: A finalidade da rede Docker criada é permitir que os containers se comuniquem entre si, facilitando a comunicação entre a aplicação Node.js e o banco de dados MySQL. <br>

<strong>Por que executar aplicações como usuário não-root?</strong> <br>
R.: Executar aplicações como usuário não-root é uma prática de segurança que limita o acesso e as permissões da aplicação, reduzindo o risco de exploits e ataques. <br>

<strong>Por que Docker não é uma máquina virtual?</strong> <br>
R.: Docker não é uma máquina virtual porque ele compartilha o kernel do sistema operacional do host, enquanto máquinas virtuais possuem seu próprio kernel. Isso torna os containers mais leves e rápidos em comparação com máquinas virtuais. <br>

<strong>O que representa o PID exibido na rota /info?</strong> <br>
R.: O PID (Process Identifier) representa o identificador único do processo que está executando dentro do container. <br>

<strong>Cite três conceitos de Sistemas Operacionais presentes neste projeto.</strong> <br>
R.: Três conceitos de Sistemas Operacionais presentes neste projeto são: 1) Processos - que representam as unidades de execução dos programas; 2) Memória - que é utilizada para armazenar dados e instruções durante a execução dos processos; 3) Redes - que permitem a comunicação entre diferentes componentes da aplicação. <br>