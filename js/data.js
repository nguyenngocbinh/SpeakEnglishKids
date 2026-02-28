/* ============================================================
   SpeakEnglish Kids – Data
   All content for speaking practice exercises
   ============================================================ */

// ── Picture Speak: child sees emoji & hint, says the word ──
const PICTURE_WORDS = [
  // Animals
  { emoji: '🐶', word: 'Dog',       category: 'animals', hint: 'A pet that barks' },
  { emoji: '🐱', word: 'Cat',       category: 'animals', hint: 'A pet that meows' },
  { emoji: '🐸', word: 'Frog',      category: 'animals', hint: 'A green animal that jumps' },
  { emoji: '🦁', word: 'Lion',      category: 'animals', hint: 'King of the jungle' },
  { emoji: '🐘', word: 'Elephant',  category: 'animals', hint: 'The biggest land animal' },
  { emoji: '🐯', word: 'Tiger',     category: 'animals', hint: 'A big striped cat' },
  { emoji: '🐧', word: 'Penguin',   category: 'animals', hint: 'A bird that cannot fly' },
  { emoji: '🐬', word: 'Dolphin',   category: 'animals', hint: 'A smart ocean animal' },
  { emoji: '🦋', word: 'Butterfly', category: 'animals', hint: 'A beautiful insect with wings' },
  { emoji: '🐍', word: 'Snake',     category: 'animals', hint: 'A long animal with no legs' },
  { emoji: '🐻', word: 'Bear',      category: 'animals', hint: 'A big furry animal' },
  { emoji: '🦊', word: 'Fox',       category: 'animals', hint: 'A clever orange animal' },
  { emoji: '🐰', word: 'Rabbit',    category: 'animals', hint: 'Has long ears and hops' },
  { emoji: '🐵', word: 'Monkey',    category: 'animals', hint: 'Loves bananas and climbs trees' },
  { emoji: '🦒', word: 'Giraffe',   category: 'animals', hint: 'Has a very long neck' },

  // Fruits
  { emoji: '🍎', word: 'Apple',      category: 'fruits', hint: 'A red or green fruit' },
  { emoji: '🍌', word: 'Banana',     category: 'fruits', hint: 'A yellow fruit monkeys love' },
  { emoji: '🍇', word: 'Grapes',     category: 'fruits', hint: 'Small round purple fruits' },
  { emoji: '🍓', word: 'Strawberry', category: 'fruits', hint: 'A small red fruit with seeds' },
  { emoji: '🍊', word: 'Orange',     category: 'fruits', hint: 'A round orange fruit' },
  { emoji: '🍉', word: 'Watermelon', category: 'fruits', hint: 'A big green fruit, red inside' },
  { emoji: '🥭', word: 'Mango',      category: 'fruits', hint: 'A sweet tropical fruit' },
  { emoji: '🍑', word: 'Peach',      category: 'fruits', hint: 'A soft fuzzy fruit' },

  // Colors
  { emoji: '🔴', word: 'Red',    category: 'colors', hint: 'The color of fire' },
  { emoji: '🔵', word: 'Blue',   category: 'colors', hint: 'The color of the sky' },
  { emoji: '🟡', word: 'Yellow', category: 'colors', hint: 'The color of the sun' },
  { emoji: '🟢', word: 'Green',  category: 'colors', hint: 'The color of grass' },
  { emoji: '🟠', word: 'Orange', category: 'colors', hint: 'The color of a carrot' },
  { emoji: '🟣', word: 'Purple', category: 'colors', hint: 'Mix of red and blue' },
  { emoji: '⚫', word: 'Black',  category: 'colors', hint: 'The darkest color' },
  { emoji: '⚪', word: 'White',  category: 'colors', hint: 'The color of snow' },

  // School
  { emoji: '📖', word: 'Book',     category: 'school', hint: 'You read this' },
  { emoji: '✏️', word: 'Pencil',   category: 'school', hint: 'You write with this' },
  { emoji: '🎒', word: 'Backpack', category: 'school', hint: 'You carry your books in this' },
  { emoji: '🏫', word: 'School',   category: 'school', hint: 'A place where you learn' },
  { emoji: '👩‍🏫', word: 'Teacher',  category: 'school', hint: 'A person who teaches you' },
  { emoji: '📏', word: 'Ruler',    category: 'school', hint: 'You measure things with this' },

  // Food
  { emoji: '🍕', word: 'Pizza',     category: 'food', hint: 'A round Italian food' },
  { emoji: '🍞', word: 'Bread',     category: 'food', hint: 'You make sandwiches with this' },
  { emoji: '🥛', word: 'Milk',      category: 'food', hint: 'A white drink from cows' },
  { emoji: '🍰', word: 'Cake',      category: 'food', hint: 'A sweet birthday dessert' },
  { emoji: '🥚', word: 'Egg',       category: 'food', hint: 'Chickens lay these' },
  { emoji: '🧀', word: 'Cheese',    category: 'food', hint: 'Mice love this' },

  // Body
  { emoji: '👁️', word: 'Eye',    category: 'body', hint: 'You see with this' },
  { emoji: '👂', word: 'Ear',    category: 'body', hint: 'You hear with this' },
  { emoji: '👃', word: 'Nose',   category: 'body', hint: 'You smell with this' },
  { emoji: '👄', word: 'Mouth',  category: 'body', hint: 'You eat and talk with this' },
  { emoji: '✋', word: 'Hand',   category: 'body', hint: 'You hold things with this' },
  { emoji: '🦶', word: 'Foot',   category: 'body', hint: 'You walk with these' },

  // Vehicles
  { emoji: '🚗', word: 'Car',       category: 'vehicles', hint: 'A vehicle with four wheels' },
  { emoji: '🚌', word: 'Bus',       category: 'vehicles', hint: 'A big vehicle for many people' },
  { emoji: '✈️', word: 'Airplane',  category: 'vehicles', hint: 'It flies in the sky' },
  { emoji: '🚂', word: 'Train',     category: 'vehicles', hint: 'It rides on rails' },
  { emoji: '🚲', word: 'Bicycle',   category: 'vehicles', hint: 'You pedal this with two wheels' },
  { emoji: '🚀', word: 'Rocket',    category: 'vehicles', hint: 'It goes to space' },

  // Weather
  { emoji: '☀️', word: 'Sunny',   category: 'weather', hint: 'Bright and warm' },
  { emoji: '🌧️', word: 'Rainy',   category: 'weather', hint: 'Water falls from clouds' },
  { emoji: '❄️', word: 'Snowy',   category: 'weather', hint: 'Cold and white' },
  { emoji: '💨', word: 'Windy',   category: 'weather', hint: 'Air blows strong' },
  { emoji: '🌈', word: 'Rainbow', category: 'weather', hint: 'Colorful arc in the sky' },
  { emoji: '☁️', word: 'Cloudy',  category: 'weather', hint: 'Gray sky, no sun' },
];

// ── Repeat Sentences: child hears & repeats ──
const REPEAT_SENTENCES = [
  // Level 1: Short & simple (3-4 words)
  { text: 'I like cats',            level: 1, emoji: '🐱' },
  { text: 'The dog is big',         level: 1, emoji: '🐶' },
  { text: 'I am happy',             level: 1, emoji: '😊' },
  { text: 'She is kind',            level: 1, emoji: '🤗' },
  { text: 'He likes apples',        level: 1, emoji: '🍎' },
  { text: 'We go home',             level: 1, emoji: '🏠' },
  { text: 'They play soccer',       level: 1, emoji: '⚽' },
  { text: 'I eat rice',             level: 1, emoji: '🍚' },
  { text: 'The sun is bright',      level: 1, emoji: '☀️' },
  { text: 'I love my family',       level: 1, emoji: '👨‍👩‍👧‍👦' },
  { text: 'The bird can fly',       level: 1, emoji: '🐦' },
  { text: 'I drink water',          level: 1, emoji: '💧' },
  { text: 'She reads books',        level: 1, emoji: '📖' },
  { text: 'We are friends',         level: 1, emoji: '🤝' },
  { text: 'It is cold today',       level: 1, emoji: '🥶' },

  // Level 2: Medium (5-7 words)
  { text: 'My favorite color is blue',          level: 2, emoji: '🔵' },
  { text: 'The cat is sleeping on the bed',     level: 2, emoji: '🐱' },
  { text: 'I go to school every day',           level: 2, emoji: '🏫' },
  { text: 'She plays the piano very well',      level: 2, emoji: '🎹' },
  { text: 'We have lunch at twelve o clock',     level: 2, emoji: '🍽️' },
  { text: 'My brother likes to play football',  level: 2, emoji: '⚽' },
  { text: 'The flowers in the garden are pretty', level: 2, emoji: '🌸' },
  { text: 'I brush my teeth every morning',     level: 2, emoji: '🪥' },
  { text: 'He rides his bicycle to school',     level: 2, emoji: '🚲' },
  { text: 'We watch cartoons on Saturday',      level: 2, emoji: '📺' },
  { text: 'The teacher reads us a story',       level: 2, emoji: '👩‍🏫' },
  { text: 'I help my mom cook dinner',          level: 2, emoji: '🍳' },
  { text: 'They swim in the pool after school', level: 2, emoji: '🏊' },
  { text: 'My dog likes to run in the park',    level: 2, emoji: '🐕' },
  { text: 'She draws beautiful pictures of animals', level: 2, emoji: '🎨' },

  // Level 3: Longer (8+ words)
  { text: 'I wake up at seven o clock every morning',           level: 3, emoji: '⏰' },
  { text: 'My family goes to the beach on weekends',            level: 3, emoji: '🏖️' },
  { text: 'The elephant is the biggest animal on land',         level: 3, emoji: '🐘' },
  { text: 'We learn English because it is very useful',         level: 3, emoji: '📚' },
  { text: 'She likes to eat strawberries with ice cream',       level: 3, emoji: '🍓' },
  { text: 'He plays basketball with his friends after school',  level: 3, emoji: '🏀' },
  { text: 'The rainbow has seven beautiful colors in the sky',  level: 3, emoji: '🌈' },
  { text: 'I want to be a doctor when I grow up',               level: 3, emoji: '👩‍⚕️' },
  { text: 'My grandmother tells me stories before I go to sleep', level: 3, emoji: '👵' },
  { text: 'We plant trees to help the earth stay green',        level: 3, emoji: '🌳' },
  { text: 'The little bird builds a nest in the tall tree',     level: 3, emoji: '🐦' },
  { text: 'I like reading books about animals and nature',      level: 3, emoji: '📖' },
  { text: 'They practice singing together for the school show', level: 3, emoji: '🎤' },
  { text: 'The stars shine so brightly in the dark night sky',  level: 3, emoji: '⭐' },
  { text: 'We should drink eight glasses of water every day',   level: 3, emoji: '💧' },
];

// ── Quick Q&A: system asks, child speaks the answer ──
const QA_QUESTIONS = [
  // Colors
  { question: 'What color is the sky?',          answer: ['blue'], emoji: '🌤️', category: 'colors' },
  { question: 'What color is grass?',            answer: ['green'], emoji: '🌿', category: 'colors' },
  { question: 'What color is the sun?',          answer: ['yellow'], emoji: '☀️', category: 'colors' },
  { question: 'What color is snow?',             answer: ['white'], emoji: '❄️', category: 'colors' },
  { question: 'What color is a banana?',         answer: ['yellow'], emoji: '🍌', category: 'colors' },
  { question: 'What color is an apple?',         answer: ['red', 'green'], emoji: '🍎', category: 'colors' },
  { question: 'What color is chocolate?',        answer: ['brown'], emoji: '🍫', category: 'colors' },

  // Animals
  { question: 'What animal says meow?',          answer: ['cat', 'a cat', 'the cat'], emoji: '🐱', category: 'animals' },
  { question: 'What animal says woof?',          answer: ['dog', 'a dog', 'the dog'], emoji: '🐶', category: 'animals' },
  { question: 'What animal is the king of the jungle?', answer: ['lion', 'a lion', 'the lion'], emoji: '🦁', category: 'animals' },
  { question: 'What animal has a long neck?',    answer: ['giraffe', 'a giraffe', 'the giraffe'], emoji: '🦒', category: 'animals' },
  { question: 'What animal can fly?',            answer: ['bird', 'a bird', 'birds', 'butterfly', 'bat'], emoji: '🐦', category: 'animals' },
  { question: 'What animal lives in the ocean?', answer: ['fish', 'dolphin', 'whale', 'shark', 'octopus'], emoji: '🐬', category: 'animals' },
  { question: 'What animal hops and has long ears?', answer: ['rabbit', 'a rabbit', 'bunny', 'a bunny'], emoji: '🐰', category: 'animals' },

  // Numbers
  { question: 'How many legs does a dog have?',  answer: ['four', '4'], emoji: '🐶', category: 'numbers' },
  { question: 'How many eyes do you have?',      answer: ['two', '2'], emoji: '👀', category: 'numbers' },
  { question: 'How many fingers do you have?',   answer: ['ten', '10'], emoji: '🖐️', category: 'numbers' },
  { question: 'How many days are in a week?',    answer: ['seven', '7'], emoji: '📅', category: 'numbers' },
  { question: 'What comes after number five?',   answer: ['six', '6'], emoji: '6️⃣', category: 'numbers' },

  // Daily life
  { question: 'What do you drink in the morning?', answer: ['milk', 'water', 'juice', 'tea'], emoji: '🥛', category: 'daily' },
  { question: 'Where do you go to learn?',       answer: ['school', 'to school', 'the school'], emoji: '🏫', category: 'daily' },
  { question: 'What do you sleep on?',           answer: ['bed', 'a bed', 'the bed', 'my bed'], emoji: '🛏️', category: 'daily' },
  { question: 'What do you use to write?',       answer: ['pencil', 'a pencil', 'pen', 'a pen'], emoji: '✏️', category: 'daily' },
  { question: 'What do you eat for breakfast?',  answer: ['bread', 'cereal', 'eggs', 'rice', 'pancakes', 'toast'], emoji: '🍞', category: 'daily' },
  { question: 'What do you wear on your feet?',  answer: ['shoes', 'socks', 'sandals', 'boots'], emoji: '👟', category: 'daily' },

  // Weather
  { question: 'What falls from the sky when it rains?', answer: ['water', 'rain', 'raindrops'], emoji: '🌧️', category: 'weather' },
  { question: 'What season is cold and has snow?',       answer: ['winter'], emoji: '❄️', category: 'weather' },
  { question: 'What season is hot and sunny?',           answer: ['summer'], emoji: '☀️', category: 'weather' },

  // Food
  { question: 'What fruit is yellow and curved?',  answer: ['banana', 'a banana'], emoji: '🍌', category: 'food' },
  { question: 'What do cows give us to drink?',    answer: ['milk'], emoji: '🐄', category: 'food' },
  { question: 'What round food comes from Italy?', answer: ['pizza'], emoji: '🍕', category: 'food' },

  // Family
  { question: 'What do you call your mother\'s mother?', answer: ['grandmother', 'grandma', 'granny', 'nana'], emoji: '👵', category: 'family' },
  { question: 'What do you call your father?',           answer: ['father', 'dad', 'daddy', 'papa'], emoji: '👨', category: 'family' },
  { question: 'What do you call your mother?',           answer: ['mother', 'mom', 'mommy', 'mama', 'mum', 'mummy'], emoji: '👩', category: 'family' },
];

// ── Speed Challenge: words to say as fast as possible ──
const SPEED_WORDS = [
  { emoji: '🐶', word: 'Dog' },
  { emoji: '🐱', word: 'Cat' },
  { emoji: '🐸', word: 'Frog' },
  { emoji: '🦁', word: 'Lion' },
  { emoji: '🍎', word: 'Apple' },
  { emoji: '🍌', word: 'Banana' },
  { emoji: '🔴', word: 'Red' },
  { emoji: '🔵', word: 'Blue' },
  { emoji: '🟡', word: 'Yellow' },
  { emoji: '🟢', word: 'Green' },
  { emoji: '📖', word: 'Book' },
  { emoji: '✏️', word: 'Pencil' },
  { emoji: '🚗', word: 'Car' },
  { emoji: '🚌', word: 'Bus' },
  { emoji: '☀️', word: 'Sun' },
  { emoji: '⭐', word: 'Star' },
  { emoji: '🍕', word: 'Pizza' },
  { emoji: '🍰', word: 'Cake' },
  { emoji: '🥛', word: 'Milk' },
  { emoji: '🍞', word: 'Bread' },
  { emoji: '👁️', word: 'Eye' },
  { emoji: '👂', word: 'Ear' },
  { emoji: '👃', word: 'Nose' },
  { emoji: '✋', word: 'Hand' },
  { emoji: '🐘', word: 'Elephant' },
  { emoji: '🐯', word: 'Tiger' },
  { emoji: '🐻', word: 'Bear' },
  { emoji: '🦊', word: 'Fox' },
  { emoji: '🐍', word: 'Snake' },
  { emoji: '🐧', word: 'Penguin' },
  { emoji: '🍇', word: 'Grapes' },
  { emoji: '🍊', word: 'Orange' },
  { emoji: '🍓', word: 'Strawberry' },
  { emoji: '🥚', word: 'Egg' },
  { emoji: '🧀', word: 'Cheese' },
  { emoji: '🚂', word: 'Train' },
  { emoji: '✈️', word: 'Airplane' },
  { emoji: '🚲', word: 'Bicycle' },
  { emoji: '🌈', word: 'Rainbow' },
  { emoji: '🐬', word: 'Dolphin' },
];

// ── Roleplay Scenarios ──
const ROLEPLAY_SCENARIOS = [
  {
    title: 'At the Restaurant',
    emoji: '🍽️',
    description: 'You are at a restaurant. The waiter asks you questions.',
    dialogue: [
      { role: 'system', text: 'Hello! Welcome to our restaurant. What would you like to eat?' },
      { role: 'child', hint: 'Say what food you want (e.g., "I would like some pizza")', accept: ['i would like', 'i want', 'can i have', 'pizza', 'chicken', 'rice', 'noodles', 'fish', 'burger', 'pasta', 'salad', 'soup', 'bread', 'sandwich'] },
      { role: 'system', text: 'Great choice! And what would you like to drink?' },
      { role: 'child', hint: 'Say what drink you want (e.g., "I would like some juice")', accept: ['i would like', 'i want', 'can i have', 'juice', 'water', 'milk', 'tea', 'lemonade', 'soda', 'cola'] },
      { role: 'system', text: 'Wonderful! Your food will be ready soon. Enjoy your meal!' },
      { role: 'child', hint: 'Say "Thank you!" or "Thanks!"', accept: ['thank you', 'thanks', 'thank'] },
    ]
  },
  {
    title: 'Meeting a New Friend',
    emoji: '🤝',
    description: 'You meet a new friend at school. Introduce yourself!',
    dialogue: [
      { role: 'system', text: 'Hi! I am Alex. What is your name?' },
      { role: 'child', hint: 'Say "My name is..." or "I am..."', accept: ['my name is', 'i am', 'i\'m', 'hello', 'hi'] },
      { role: 'system', text: 'Nice to meet you! How old are you?' },
      { role: 'child', hint: 'Say "I am ... years old"', accept: ['i am', 'i\'m', 'years old', 'seven', 'eight', 'nine', 'ten', '7', '8', '9', '10'] },
      { role: 'system', text: 'Cool! What is your favorite color?' },
      { role: 'child', hint: 'Say "My favorite color is..."', accept: ['my favorite color is', 'i like', 'red', 'blue', 'green', 'yellow', 'purple', 'pink', 'orange', 'black', 'white'] },
      { role: 'system', text: 'That\'s a nice color! Do you want to play together?' },
      { role: 'child', hint: 'Say "Yes!" or "Yes, let\'s play!"', accept: ['yes', 'sure', 'okay', 'let\'s play', 'of course', 'yeah'] },
    ]
  },
  {
    title: 'At the Pet Shop',
    emoji: '🐾',
    description: 'You are visiting a pet shop. Talk about the animals!',
    dialogue: [
      { role: 'system', text: 'Welcome to the pet shop! What animal do you like?' },
      { role: 'child', hint: 'Say an animal you like (e.g., "I like dogs")', accept: ['i like', 'dog', 'cat', 'rabbit', 'fish', 'bird', 'hamster', 'turtle', 'parrot', 'bunny', 'kitten', 'puppy'] },
      { role: 'system', text: 'That\'s a great animal! What color do you want it to be?' },
      { role: 'child', hint: 'Say a color (e.g., "I want a brown one")', accept: ['i want', 'brown', 'white', 'black', 'golden', 'orange', 'gray', 'grey', 'yellow', 'red'] },
      { role: 'system', text: 'And what name will you give your pet?' },
      { role: 'child', hint: 'Say a name (e.g., "I will call it Buddy")', accept: ['i will call', 'its name', 'name is', 'buddy', 'max', 'bella', 'luna', 'charlie'] },
      { role: 'system', text: 'What a lovely name! Take good care of your new pet! Goodbye!' },
      { role: 'child', hint: 'Say "Goodbye!" or "Thank you! Goodbye!"', accept: ['goodbye', 'bye', 'thank you', 'thanks', 'see you'] },
    ]
  },
  {
    title: 'At the Doctor',
    emoji: '🏥',
    description: 'You are not feeling well. Talk to the doctor.',
    dialogue: [
      { role: 'system', text: 'Hello! How are you feeling today?' },
      { role: 'child', hint: 'Say how you feel (e.g., "I don\'t feel well" or "I have a headache")', accept: ['i don\'t feel well', 'i feel sick', 'i have', 'headache', 'stomach', 'hurts', 'pain', 'cold', 'fever', 'cough', 'not well', 'not good', 'bad'] },
      { role: 'system', text: 'Oh no! Let me check. Where does it hurt?' },
      { role: 'child', hint: 'Point to where it hurts (e.g., "My head hurts" or "My tummy hurts")', accept: ['my head', 'my tummy', 'my stomach', 'my throat', 'my hand', 'my leg', 'my arm', 'my ear', 'here', 'hurts'] },
      { role: 'system', text: 'I see. You need to rest and drink lots of water. Do you understand?' },
      { role: 'child', hint: 'Say "Yes, I understand" or "Okay, thank you"', accept: ['yes', 'okay', 'thank you', 'thanks', 'i understand', 'i will'] },
      { role: 'system', text: 'Get well soon! Goodbye!' },
      { role: 'child', hint: 'Say "Thank you, doctor! Goodbye!"', accept: ['thank you', 'thanks', 'goodbye', 'bye', 'doctor'] },
    ]
  },
  {
    title: 'Shopping for Clothes',
    emoji: '🛍️',
    description: 'You are at a clothing store looking for new clothes.',
    dialogue: [
      { role: 'system', text: 'Hello! Can I help you? What are you looking for?' },
      { role: 'child', hint: 'Say what you need (e.g., "I need a new shirt")', accept: ['i need', 'i want', 'i\'m looking for', 'shirt', 'pants', 'dress', 'shoes', 'jacket', 'hat', 'socks', 'coat'] },
      { role: 'system', text: 'Sure! What color would you like?' },
      { role: 'child', hint: 'Say your preferred color', accept: ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'black', 'white', 'orange', 'brown', 'i like', 'i want'] },
      { role: 'system', text: 'Here you go! Do you like it?' },
      { role: 'child', hint: 'Say "Yes, I like it!" or "It\'s very nice!"', accept: ['yes', 'i like it', 'it\'s nice', 'it\'s great', 'beautiful', 'nice', 'great', 'good', 'perfect', 'love it'] },
      { role: 'system', text: 'Wonderful! Thank you for shopping here. Have a nice day!' },
      { role: 'child', hint: 'Say "Thank you! Have a nice day!"', accept: ['thank you', 'thanks', 'have a nice day', 'goodbye', 'bye'] },
    ]
  },
  {
    title: 'Asking for Directions',
    emoji: '🗺️',
    description: 'You are lost and need to ask for directions.',
    dialogue: [
      { role: 'system', text: 'Hello! You look lost. Can I help you?' },
      { role: 'child', hint: 'Say "Yes, please! Where is the park?" or ask for a place', accept: ['yes', 'please', 'where is', 'the park', 'the school', 'the library', 'the hospital', 'the store', 'the zoo', 'help me'] },
      { role: 'system', text: 'Go straight and turn left. It\'s next to the big tree. Can you repeat that?' },
      { role: 'child', hint: 'Repeat: "Go straight and turn left"', accept: ['go straight', 'turn left', 'straight', 'left', 'next to'] },
      { role: 'system', text: 'Perfect! You\'re welcome. Goodbye!' },
      { role: 'child', hint: 'Say "Thank you very much! Goodbye!"', accept: ['thank you', 'thanks', 'goodbye', 'bye', 'very much'] },
    ]
  },
];

// ── Read Aloud passages ──
const READ_ALOUD_TEXTS = [
  // Level 1: Single sentences
  { text: 'The cat sits on the mat.',                level: 1, emoji: '🐱', title: 'The Cat' },
  { text: 'I have a big red ball.',                  level: 1, emoji: '🔴', title: 'My Ball' },
  { text: 'The dog runs in the park.',               level: 1, emoji: '🐶', title: 'The Dog' },
  { text: 'She likes to eat apples.',                level: 1, emoji: '🍎', title: 'Apples' },
  { text: 'We go to school by bus.',                 level: 1, emoji: '🚌', title: 'The Bus' },
  { text: 'My mom makes yummy cake.',                level: 1, emoji: '🍰', title: 'Yummy Cake' },
  { text: 'The bird sings a happy song.',            level: 1, emoji: '🐦', title: 'The Bird' },
  { text: 'I can count from one to ten.',            level: 1, emoji: '🔢', title: 'Counting' },
  { text: 'The sun shines in the blue sky.',         level: 1, emoji: '☀️', title: 'The Sun' },
  { text: 'He has two brown eyes.',                  level: 1, emoji: '👀', title: 'Brown Eyes' },

  // Level 2: Two sentences
  { text: 'I wake up at seven every morning. I brush my teeth and eat breakfast.',
    level: 2, emoji: '⏰', title: 'My Morning' },
  { text: 'My dog is called Max. He is brown and very friendly.',
    level: 2, emoji: '🐶', title: 'My Dog Max' },
  { text: 'Today is sunny and warm. We play outside in the garden.',
    level: 2, emoji: '☀️', title: 'A Sunny Day' },
  { text: 'I like reading books before bed. My favorite book is about a brave lion.',
    level: 2, emoji: '📖', title: 'Bedtime Reading' },
  { text: 'My sister plays the piano. She practices every day after school.',
    level: 2, emoji: '🎹', title: 'My Sister' },
  { text: 'We have a garden at home. There are many beautiful flowers in it.',
    level: 2, emoji: '🌸', title: 'Our Garden' },
  { text: 'The monkey climbs the tall tree. He eats bananas at the top.',
    level: 2, emoji: '🐵', title: 'The Monkey' },
  { text: 'My friend and I play football. We play at the park every Saturday.',
    level: 2, emoji: '⚽', title: 'Football Fun' },

  // Level 3: Short paragraphs
  { text: 'My name is Tom. I am eight years old. I live in a big house with my family. I have a dog and a cat. I love them very much.',
    level: 3, emoji: '👦', title: 'About Me' },
  { text: 'Today we went to the zoo. We saw lions, elephants, and monkeys. The penguins were my favorite. They walked in a funny way.',
    level: 3, emoji: '🦁', title: 'At the Zoo' },
  { text: 'I like summer because it is warm and sunny. We go to the beach and swim in the sea. I build sandcastles with my friends. It is so much fun.',
    level: 3, emoji: '🏖️', title: 'Summer Fun' },
  { text: 'My school is big and beautiful. I have many friends there. My favorite subject is English. I like to learn new words every day. My teacher is very kind.',
    level: 3, emoji: '🏫', title: 'My School' },
  { text: 'Butterflies are very pretty. They have colorful wings. They fly from flower to flower. They drink sweet nectar. I like watching them in the garden.',
    level: 3, emoji: '🦋', title: 'Butterflies' },
  { text: 'On Saturday morning I help my mom. I clean my room and make my bed. Then we cook lunch together. I like helping my family. It makes me feel happy.',
    level: 3, emoji: '🏠', title: 'Helping Mom' },
];
