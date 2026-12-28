const parcoursDaten = {
  "00": {
    accordion: {
      "panel-info": "NÜRNBERG war im Mittelalter eine der bedeutendsten Städte Europas. Auf der mächtigen Kaiserburg hielten sich viele deutsche Könige und Kaiser auf.",
      "panel-image": "assets/00-1-1.JPG",
      "panel-image-alt": "Innenstadt von Nürnberg mit Burgstraße",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Sinwell-Turm", image: "assets/00-3-1.JPG", imageAlt: "Sinwell-Turm", feedback: "Der Turm gehört zur Nürnberger Kaiserburg. Seine Spitze liegt fast 100 Meter über dem Marktplatz von Nürnberg." },
      { text: "Dürer-Haus", image: "assets/00-3-2.JPG", imageAlt: "Albrecht-Dürer-Haus", feedback: "Der berühmte Maler Albrecht Dürer lebte und arbeitete hier vor 500 Jahren. Das Fachwerkhaus ist heute ein Museum." },
      { text: "Narrenschiff-Brunnen", image: "assets/00-3-3.JPG", imageAlt: "Narrenschiff-Brunnen", feedback: "Diesem Brunnen fehlt etwas, das sonst jeder Brunnen hat: Wasser. Eigentlich sollte es aus der Krähenfigur sprudeln, die man im Bild sieht." },
    ],
    quiz: [
      {
        question: "Welches Verkehrsmittel fuhr in Nürnberg deutschlandweit zum ersten Mal?",
        options: ["Dampfeisenbahn", "Dampfschiff", "Luftschiff"],
        feedback: "1835 fuhr in Nürnberg die erste Dampfeisenbahn Deutschlands. Die Strecke führte in die benachbarte Stadt Fürth.",
      },
      {
        question: "Wie bezeichnen sich viele Leute in Nürnberg selbst?",
        options: ["Als Franken", "Als Bayern", "Als Schwaben"],
        feedback: "Nürnberg liegt zwar im Bundesland Bayern, die Region heißt jedoch Franken. Viele Menschen in der Gegend verstehen sich deshalb vor allem als Franken.",
      },
    ],
  },
  "01": {
    accordion: {
      "panel-info": "DRESDEN ist für seine prächtigen Bauwerke und seine weltberühmten Kunstsammlungen bekannt. Jahrhundertelang saßen hier die sächsischen Kurfürsten und Könige und wollten für sich eine Residenzstadt, die sich neben Paris und Wien sehen lassen konnte.",
      "panel-image": "assets/01-1-1.JPG",
      "panel-image-alt": "Elbufer in Dresden",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Brandenburg", "... in Hessen", "... in Sachsen", "... in Thüringen"],
          answer: "... in Sachsen",
        },
        {
          name: "Fluss",
          options: ["... an der Elbe", "... an der Mulde", "... an der Oder", "... an der Saale"],
          answer: "... an der Elbe",
        },
      ],
    },
    population: {
      city: "Dresden",
      inhabitants: 565000,
    },
    memory: [
      { text: "Zwinger", image: "assets/01-3-1.JPG", imageAlt: "Nymphenbad im Zwinger", feedback: "Der Dresdner Zwinger ist ein riesiger Innenhof mit prächtigen Gebäuden, in dem Kurfürst August der Starke rauschende Feste feierte. Das Foto zeigt einen kleinen Teil des Zwingers, das sogenannte Nymphenbad." },
      { text: "Semperoper", image: "assets/01-3-2.JPG", imageAlt: "Semperoper", feedback: "Die Semperoper verdankt ihren Namen dem Architekten Gottfried Semper. Er entwarf gleich zweimal ein Opernhaus für Dresden, denn das erste brannte 1869 ab." },
      { text: "Zigaretten-Fabrik Yenidze", image: "assets/01-3-3.JPG", imageAlt: "Die ehemalige Zigaretten-Fabrik Yenidze", feedback: "Dieses Gebäude sieht aus wie eine Moschee. Tatsächlich wurden hier früher Zigaretten hergestellt, und der schlanke Turm war ein geschickt verkleideter Schornstein." },
    ],
    quiz: [
      {
        question: "Wonach ist der Dresdner Weihnachtsmarkt benannt?",
        options: ["Stollen", "Adventskränze", "Christbaumkugeln"],
        feedback: "Der Striezelmarkt heißt so nach den Christstollen, die in Dresden 'Striezel' genannt werden. Ursprünglich ist das der regionale Name für ein längliches Hefegebäck.",
      },
      {
        question: "Was sammelte August der Starke in großen Mengen?",
        options: ["Porzellan", "Modelleisenbahnen", "Mützen"],
        feedback: "Der Kurfürst scherzte angeblich, er litte an der 'Porzellankrankheit'. Seine umfangreiche Porzellansammlung ist heute im Zwinger ausgestellt.",
      },
    ],
  },
  "02": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "03": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "04": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "05": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "06": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "07": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "08": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "09": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "10": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "11": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
  "12": {
    accordion: {
      "panel-info": "Das Testbild zeigt drei farbige Balken.",
      "panel-image": "assets/test-balken.png",
      "panel-image-alt": "Drei Balken in Blau, Grün und Orange",
    },
    geography: {
      fields: [
        {
          name: "Bundesland",
          options: ["... in Baden-Württemberg", "... in Bayern", "... in Hessen", "... in Sachsen"],
          answer: "... in Bayern",
        },
        {
          name: "Fluss",
          options: ["... an der Isar", "... am Main", "... an der Pegnitz", "... an der Regnitz"],
          answer: "... an der Pegnitz",
        },
      ],
    },
    population: {
      city: "Nürnberg",
      inhabitants: 530000,
    },
    memory: [
      { text: "Blau", image: "assets/test-blau.png", imageAlt: "Blaue Fläche", feedback: "Blau passt zur blauen Fläche." },
      { text: "Grün", image: "assets/test-gruen.png", imageAlt: "Grüne Fläche", feedback: "Grün passt zur grünen Fläche." },
      { text: "Orange", image: "assets/test-orange.png", imageAlt: "Orangefarbene Fläche", feedback: "Orange passt zur orangefarbenen Fläche." },
    ],
    quiz: [
      {
        question: "Wie viele Balken zeigt das Testbild?",
        options: ["Drei", "Zwei", "Vier"],
        feedback: "Das Testbild zeigt drei Balken.",
      },
      {
        question: "Welche Farbe hat der erste Balken?",
        options: ["Blau", "Orange", "Grün"],
        feedback: "Der erste Balken ist blau.",
      },
    ],
  },
};
