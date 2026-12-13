// 例句与词义配图（真实图片，静态站点免 Key 方案）
(function () {
  const EXAMPLES = {
    "Hello": "Hello! It's nice to see you again.",
    "Good morning": "Good morning! Did you sleep well?",
    "Good night": "Good night, and sweet dreams.",
    "Thank you": "Thank you for helping me with my homework.",
    "Please": "Could you open the window, please?",
    "Sorry": "I'm sorry I'm late; the bus was delayed.",
    "Yes": "Yes, I would love a cup of tea.",
    "Goodbye": "Goodbye! Have a safe trip home.",
    "I": "I study English every evening.",
    "you": "You are doing very well.",
    "name": "My name is Li Hua.",
    "student": "She is a first-year university student.",
    "teacher": "Our teacher explains grammar very clearly.",
    "friend": "He has been my best friend since childhood.",
    "country": "Which country would you most like to visit?",
    "music": "I listen to music while I study.",
    "water": "Drink more water when the weather is hot.",
    "coffee": "I'd like a black coffee, please.",
    "tea": "Would you prefer green tea or black tea?",
    "rice": "This restaurant serves rice with almost every dish.",
    "bread": "We bought fresh bread from the bakery.",
    "menu": "Could I see the menu, please?",
    "bill": "Could we have the bill, please?",
    "delicious": "The soup is absolutely delicious.",
    "now": "I'm busy right now; can I call you back?",
    "today": "Today is the first day of the course.",
    "tomorrow": "The meeting has been moved to tomorrow.",
    "morning": "I go for a run every morning.",
    "afternoon": "Let's meet at two in the afternoon.",
    "evening": "The evening lecture starts at seven.",
    "time": "What time does the train leave?",
    "hour": "The journey takes about an hour.",
    "where": "Where is the nearest underground station?",
    "left": "Turn left at the traffic lights.",
    "right": "The bank is on your right.",
    "straight": "Go straight ahead for two blocks.",
    "station": "The station is just across the street.",
    "bank": "I need to withdraw money from the bank.",
    "here": "Please wait here for a moment.",
    "help": "Could you help me carry this bag?",
    "buy": "I want to buy a souvenir for my family.",
    "price": "The price of the phone has dropped.",
    "cheap": "This market is known for cheap clothes.",
    "expensive": "The hotel was too expensive for us.",
    "pay": "You can pay by card or in cash.",
    "cash": "Do you have enough cash for the ticket?",
    "store": "The store closes at nine every day.",
    "change": "Here is your change, and the receipt.",
    "family": "My family has dinner together every Sunday.",
    "father": "My father works in a hospital.",
    "mother": "My mother teaches at a primary school.",
    "brother": "My younger brother loves playing football.",
    "sister": "My sister is studying abroad this year.",
    "son": "Her son just started secondary school.",
    "daughter": "Their daughter is learning the piano.",
    "child": "Every child has the right to education.",
    "weather": "The weather is perfect for a picnic.",
    "sunny": "It's sunny, so don't forget your hat.",
    "rainy": "The rainy season usually starts in June.",
    "cloudy": "It's cloudy today, but it won't rain.",
    "cold": "It's too cold to go out without a coat.",
    "hot": "It was so hot that we stayed indoors.",
    "warm": "Spring brings warm and pleasant days.",
    "snow": "Heavy snow closed the mountain road.",
    "analyse": "We need to analyse the data before deciding.",
    "assess": "Teachers assess students in several ways.",
    "significant": "There was a significant rise in sales.",
    "hypothesis": "The experiment tested a simple hypothesis.",
    "evidence": "The report provides strong evidence for the claim.",
    "implication": "The policy has important economic implications.",
    "phenomenon": "Urban migration is a global phenomenon.",
    "methodology": "The methodology section explains the research design.",
    "correlation": "The study found a correlation between sleep and memory.",
    "sustainable": "Cities need more sustainable transport systems.",
    "increase": "Online sales increased sharply last year.",
    "decrease": "The number of smokers has decreased gradually.",
    "fluctuate": "House prices tend to fluctuate over time.",
    "plateau": "After rapid growth, the figure plateaued.",
    "peak": "Unemployment peaked at eight percent in 2010.",
    "decline": "Birth rates declined steadily across the decade.",
    "marginal": "There was only a marginal change in the second year.",
    "respectively": "France and Germany grew by 4% and 6% respectively.",
    "argue": "Some people argue that homework should be limited.",
    "advocate": "Many experts advocate a balanced approach.",
    "drawback": "The main drawback is the high cost.",
    "controversial": "The proposal remains highly controversial.",
    "inevitable": "Some degree of change is inevitable.",
    "mitigate": "Trees can help mitigate urban heat.",
    "prioritise": "Governments must prioritise public health.",
    "justify": "The benefits do not justify the risks.",
    "memorable": "The trip was one of the most memorable of my life.",
    "atmosphere": "The cafe has a relaxed and friendly atmosphere.",
    "tradition": "The festival is an old local tradition.",
    "recommend": "I would highly recommend this book.",
    "perspective": "Studying abroad changed my perspective.",
    "challenging": "Learning a new language is challenging but rewarding.",
    "gradually": "My speaking skills improved gradually.",
    "appreciate": "I really appreciate your patience and help."
  };

  const IMG_KEYS = {
    "analyse":"charts","assess":"checklist","significant":"growth","hypothesis":"laboratory","evidence":"documents",
    "implication":"concept","phenomenon":"earth","methodology":"blueprint","correlation":"graph","sustainable":"nature",
    "increase":"growth","decrease":"decline","fluctuate":"waves","plateau":"mountain","peak":"mountain","decline":"autumn",
    "marginal":"ruler","respectively":"numbers","argue":"debate","advocate":"megaphone","drawback":"warning",
    "controversial":"scales","inevitable":"time","mitigate":"shield","prioritise":"target","justify":"writing",
    "memorable":"photos","atmosphere":"cafe","tradition":"lantern","recommend":"book","perspective":"eye",
    "challenging":"climbing","gradually":"snail","appreciate":"heart","important":"award","crucial":"key",
    "benefit":"harvest","risk":"warning","opportunity":"door","solution":"puzzle",
    "problem":"puzzle","idea":"lightbulb","reason":"thinking","method":"tools","goal":"target","result":"trophy",
    "concept":"lightbulb","theory":"books","research":"microscope","data":"charts","technology":"computer",
    "education":"school","environment":"forest","health":"healthcare","economy":"money","culture":"art",
    "society":"people","government":"government","policy":"documents","energy":"electricity","pollution":"smoke",
    "climate":"weather","urban":"city","transport":"train","work":"office","career":"office","finance":"money"
  };

  function imgUrl(key) {
    var k = String(key || "study").trim() || "study";
    var enc = encodeURIComponent(k);
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) & 0xffff;
    return "https://loremflickr.com/640/480/" + enc + "?lock=" + h;
  }

  Object.keys(COURSES).forEach(function (k) {
    COURSES[k].units.forEach(function (u) {
      u.vocab.forEach(function (item) {
        var key = String(item.w).toLowerCase();
        if (EXAMPLES[item.w]) item.ex = EXAMPLES[item.w];
        else if (EXAMPLES[key]) item.ex = EXAMPLES[key];
        var imgKey = IMG_KEYS[item.w] || IMG_KEYS[key] || (/^[a-z]+$/.test(key) ? key : "study");
        item.img = imgUrl(imgKey);
      });
    });
  });

  window.IMG_KEYS = IMG_KEYS;
  window.EXAMPLES = EXAMPLES;
  window.IMG_URL = imgUrl;
})();
