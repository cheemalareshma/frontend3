const quizData = [
    {
      question: "What is the capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "What is the largest planet in our solar system?",
      options: ["Mars", "Saturn", "Jupiter", "Neptune"],
      answer: "Jupiter",
    },
    {
      question: "Which country won the FIFA World Cup in 2018?",
      options: ["Brazil", "Germany", "France", "Argentina"],
      answer: "France",
    },
    {
      question: "What is the tallest mountain in the world?",
      options: ["Mount Everest", "K2", "Kangchenjunga", "Makalu"],
      answer: "Mount Everest",
    },
    {
      question: "Which is the largest ocean on Earth?",
      options: [
        "Pacific Ocean",
        "Indian Ocean",
        "Atlantic Ocean",
        "Arctic Ocean",
      ],
      answer: "Pacific Ocean",
    },
    {
      question: "What is the chemical symbol for gold?",
      options: ["Au", "Ag", "Cu", "Fe"],
      answer: "Au",
    },
    {
      question: "Who painted the Mona Lisa?",
      options: [
        "Pablo Picasso",
        "Vincent van Gogh",
        "Leonardo da Vinci",
        "Michelangelo",
      ],
      answer: "Leonardo da Vinci",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Mars", "Venus", "Mercury", "Uranus"],
      answer: "Mars",
    },
    {
      question: "What is the largest species of shark?",
      options: [
        "Great White Shark",
        "Whale Shark",
        "Tiger Shark",
        "Hammerhead Shark",
      ],
      answer: "Whale Shark",
    },
    {
      question: "Which animal is known as the King of the Jungle?",
      options: ["Lion", "Tiger", "Elephant", "Giraffe"],
      answer: "Lion",
    },
    {
      question: "What is the capital of Japan?",
      options: ["Tokyo", "Kyoto", "Osaka", "Nagoya"],
      answer: "Tokyo",
    },
    {
      question: "Which element has the atomic number 1?",
      options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
      answer: "Hydrogen",
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: [
        "Charles Dickens",
        "William Shakespeare",
        "Mark Twain",
        "Leo Tolstoy",
      ],
      answer: "William Shakespeare",
    },
    {
      question: "What is the smallest country in the world?",
      options: ["Monaco", "San Marino", "Liechtenstein", "Vatican City"],
      answer: "Vatican City",
    },
    {
      question: "Which planet is known for its rings?",
      options: ["Venus", "Saturn", "Jupiter", "Neptune"],
      answer: "Saturn",
    },
    {
      question: "Who discovered penicillin?",
      options: [
        "Marie Curie",
        "Alexander Fleming",
        "Louis Pasteur",
        "Isaac Newton",
      ],
      answer: "Alexander Fleming",
    },
    {
      question: "Which continent is the Sahara Desert located on?",
      options: ["Asia", "Africa", "Australia", "Europe"],
      answer: "Africa",
    },
    {
      question: "What is the main ingredient in guacamole?",
      options: ["Tomato", "Avocado", "Onion", "Pepper"],
      answer: "Avocado",
    },
    {
      question: "Which country is known as the Land of the Rising Sun?",
      options: ["China", "South Korea", "Thailand", "Japan"],
      answer: "Japan",
    },
  ];
  const quizcontainer=document.getElementById("quiz");
  const resultcontainer=document.getElementById("result");
  const submitbutton=document.getElementById("submitbutton");
  const retrybutton=document.getElementById("retrybutton");
  const showanswerbutton=document.getElementById("showanswer");
  let currentquestion=0;
  let score=0;
  let inncorrect=[];
  function sufflearray(array){
    for(let i=array.length-1;i>0;i--){
       const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
    }
  }
  function displayquestion(){
    const questiondata=quizData[currentquestion];
    const questionelement=document.createElement("div");
    questionelement.className="question";
    questionelement.innerHTML=`${currentquestion+1}.${questiondata.question}`;
    const optionselement=document.createElement("div");
    optionselement.className="options";
    const suffledoptions=[...questiondata.options];
     sufflearray(suffledoptions);
    for(let i=0; i<suffledoptions.length;i++){
      const option=document.createElement("label");
      option.className="option";
      const radio=document.createElement("input");
      radio.className="radio";
      radio.type="button";
      radio.style.width="300px";
      radio.style.borderRadius="20px";
      radio.style.height="40px";
      radio.name="quiz";
      radio.value=suffledoptions[i];
     // const optiontext=document.createTextNode(suffledoptions[i]);
      option.appendChild(radio);
      //option.appendChild(optiontext);
      optionselement.appendChild(option);
      quizcontainer.innerHTML="";
      quizcontainer.appendChild(questionelement);
      quizcontainer.appendChild(optionselement);
      quizcontainer.style.marginLeft="20px";
      submitbutton.style.marginLeft="30px";
      submitbutton.style.width="100px";
      submitbutton.style.fontSize="1.3rem";
      radio.style.fontSize="1.3rem";
      radio.style.boxShadow="2px 2px 2px black";
      
    }
  }
  function checkanswer(){
    const selectedoption=document.querySelector('input[name="quiz"]');
    if(selectedoption){
      const answer=selectedoption.value;
      if(answer===quizData[currentquestion].answer){
        score++;
      }
      else{
        inncorrect.push({
         question: quizData[currentquestion].question,
         inncorrectanswer:answer,
         correctanswer:quizData[currentquestion].answer,
        });
      }
      currentquestion++;
      selectedoption.checked=false;
      if(currentquestion<quizData.length){
        displayquestion();
      } 
      else{ 
       //submitted();
        displayresult();
      }
    }
  }
  function displayresult(){
    quizcontainer.style.display="none";
    submitbutton.style.display="none";
    retrybutton.style.display="inline-block";
    showanswerbutton.style.display="inline-block";
    resultcontainer.innerHTML=`you scored ${score} out of ${quizData.length+1}`;
  }
  function retry(){
   score=0;
   currentquestion=0;
   inncorrect=[];
   retrybutton.style.display="none";
   submitbutton.style.display="inline-block";
   showanswerbutton.style.display="none";
   quizcontainer.style.display="block";
   resultcontainer.innerHTML="";
   displayquestion();
  }
  function showanswer(){
    submitbutton.style.display="none";
    quizcontainer.style.display="none";
    showanswerbutton.style.display="none";
    retrybutton.style.display="inline-block";
    let inncorrectanswerhtml="";
    for(i=0;i<inncorrect.length;i++){
     inncorrectanswerhtml+=`<p>
     <strong> question:</strong> ${inncorrect[i].question}<br>
     <strong>your answer:</strong>${inncorrect[i].inncorrectanswer}<br>
     <strong>correct answer:</strong>${inncorrect[i].correctanswer}
     </p>
     `;
    }
     resultcontainer.innerHTML = `
    <p>You scored ${score} out of ${quizData.length}!</p>
    <p>Incorrect Answers:</p>
    ${inncorrectanswerhtml}
  `;
  }
  submitbutton.addEventListener("click",checkanswer);
  retrybutton.addEventListener("click",retry);
  showanswerbutton.addEventListener("click",showanswer);
  displayquestion();