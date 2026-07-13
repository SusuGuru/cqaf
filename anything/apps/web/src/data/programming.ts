export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  readingTime: number;
  content: string[];
  codeExample?: string;
  keyTerms?: { term: string; definition: string }[];
}

export interface Section {
  id: string;
  title: string;
  color: string;
  lessons: Lesson[];
}

export const courseSections: Section[] = [
  {
    id: 'foundations',
    title: 'FOUNDATIONS',
    color: 'blue',
    lessons: [
      {
        id: 'what-is-programming',
        title: 'What Is Programming?',
        subtitle: 'Understanding how computers execute instructions',
        readingTime: 5,
        content: [
          'Programming is the art and science of instructing a computer to perform a specific sequence of operations. At its most fundamental level, a computer is an extraordinarily powerful — yet remarkably literal — machine. It will do precisely what you tell it, nothing more and nothing less. The challenge of programming lies in bridging the gap between human intent and machine instruction.',
          'Consider how you make a cup of tea. You know intuitively when the water is hot enough, how much milk looks right, and when to stop stirring. A computer has none of these instincts. Every step must be expressed with absolute precision. If the instructions are ambiguous, incomplete, or out of order, the computer will either fail or produce an unexpected result. Programming teaches you to think with this kind of systematic precision.',
          'A programme is a set of instructions written in a programming language — a formal notation that both humans and machines can interpret. The language acts as a translator between your high-level ideas (sort this list, send this email, display this image) and the low-level binary operations the processor actually executes.',
          "The history of programming stretches back to the mid-twentieth century. Ada Lovelace is widely credited as the first programmer, having written an algorithm intended for Charles Babbage's Analytical Engine in 1843 — before any computer existed to run it. In 1945, Grace Hopper discovered one of the first computer bugs (a literal moth trapped in a relay) and coined the term. By the 1950s and 1960s, languages like FORTRAN, COBOL, and LISP were being used to write real programmes for real machines.",
          'Today there are hundreds of programming languages, each designed with a different philosophy and use case. Python prioritises readability and rapid development. C gives the programmer fine-grained control over memory and hardware. JavaScript runs inside web browsers and powers interactive websites. Java is designed for portability — write once, run anywhere. Despite these differences, virtually all modern languages share the same foundational concepts: variables, control structures, functions, and data structures.',
          'Understanding programming is increasingly important beyond computer science. Biologists write scripts to analyse genomic data. Journalists use Python to investigate datasets. Architects write parametric scripts to generate building forms. Economists build simulation models. Programming is no longer a niche skill — it is a form of literacy for the modern world.',
          'This course introduces you to these foundational concepts using clear examples and practical exercises. By the end, you will not simply know how to code — you will have developed a new way of thinking: precise, systematic, and creative.',
        ],
        keyTerms: [
          {
            term: 'Programme',
            definition:
              'A sequence of instructions written in a programming language that a computer can execute.',
          },
          {
            term: 'Programming Language',
            definition:
              'A formal notation used to write programmes, bridging human intent and machine instruction.',
          },
          {
            term: 'Algorithm',
            definition:
              'A precise, step-by-step procedure for solving a problem or accomplishing a task.',
          },
          {
            term: 'Bug',
            definition:
              'An error or flaw in a programme that causes it to produce an incorrect or unexpected result.',
          },
        ],
      },
      {
        id: 'how-computers-work',
        title: 'How Computers Work',
        subtitle: 'From transistors to running programmes',
        readingTime: 6,
        content: [
          'To write effective programmes, it helps enormously to understand what happens beneath the surface when your code runs. A computer is not magic — it is an intricate hierarchy of abstractions, each layer hiding the complexity of the one below it.',
          'At the very bottom lies physics. Modern computers are built from billions of transistors — tiny electronic switches that can be either on or off. By combining transistors in patterns called logic gates, engineers create circuits that can perform basic logical operations: AND, OR, NOT. From these gates, more complex structures are built: adders, multiplexers, registers, and memory cells.',
          'These binary states — on and off, true and false, 1 and 0 — form the foundation of computing. Everything a computer processes is ultimately represented as sequences of bits (binary digits). A single bit holds either 0 or 1. Eight bits form a byte, which can represent 256 distinct values (2 to the power of 8). With enough bits, you can represent any number, any character, any colour, any sound, any instruction.',
          'The Central Processing Unit (CPU) is the brain of the computer. It continuously fetches instructions from memory, decodes them, executes them, and writes results back — a cycle that repeats billions of times per second in modern processors. The speed of this cycle is measured in Hertz; a modern laptop CPU may run at 3 GHz, meaning three billion cycles per second.',
          'Memory comes in two main varieties. Random Access Memory (RAM) is fast, temporary storage. Your programme and its data live in RAM while running. When you switch off the computer, RAM is cleared. Long-term storage — hard drives and solid-state drives — is slower but persistent. When you launch a programme, the operating system loads it from storage into RAM so the CPU can access it quickly.',
          'The operating system (OS) sits between your programme and the hardware. It manages resources: allocating memory, scheduling CPU time between multiple running programmes, and providing standardised interfaces to hardware like screens, keyboards, and network cards. When your Python script opens a file, it asks the OS to do so; the OS manages the actual disk access.',
          'Understanding this hierarchy helps you write better code. You learn why accessing data from RAM is orders of magnitude faster than reading from disk. You understand why infinite loops crash programmes. You appreciate why memory management matters. The computer is not a mystery — it is a deterministic machine following rules, and those rules are learnable.',
        ],
        keyTerms: [
          {
            term: 'Bit',
            definition: 'The smallest unit of data in a computer, representing either 0 or 1.',
          },
          {
            term: 'CPU',
            definition:
              'Central Processing Unit — the primary component that executes instructions.',
          },
          {
            term: 'RAM',
            definition:
              'Random Access Memory — fast, temporary storage used by running programmes.',
          },
          {
            term: 'Operating System',
            definition:
              'Software that manages hardware resources and provides services to programmes.',
          },
        ],
      },
      {
        id: 'compilation-process',
        title: 'The Compilation Process',
        subtitle: 'How source code becomes executable instructions',
        readingTime: 5,
        content: [
          'When you write a programme, you write it in a human-readable programming language: Python, Java, C, or any of dozens of others. The CPU, however, only understands machine code — raw binary instructions specific to its architecture. Bridging this gap is the job of the compiler or interpreter.',
          'A compiler is a programme that reads your entire source code and translates it into machine code before execution. The result is an executable file — a programme that can be run directly. C and C++ are classic compiled languages. The compilation process involves several stages: lexical analysis (breaking the code into tokens), parsing (building a syntactic tree), semantic analysis (checking meaning and types), optimisation (improving efficiency), and code generation (producing machine instructions).',
          'An interpreter, by contrast, reads and executes your code line by line at runtime, without first translating the whole thing. Python and JavaScript (in basic form) work this way. There is no separate compilation step; you simply run the script. This makes development faster and more interactive but often slower at runtime than compiled code.',
          'Many modern environments use a hybrid approach. Java, for example, compiles source code to an intermediate form called bytecode, which is then executed by the Java Virtual Machine (JVM). This gives portability — the same bytecode runs on any system with a JVM — while allowing extensive runtime optimisation. Python similarly compiles to bytecode cached in .pyc files.',
          'Just-in-Time (JIT) compilation is another strategy, used by modern JavaScript engines and the JVM. The interpreter identifies frequently-executed code paths ("hot spots") and compiles them to machine code on the fly, combining the flexibility of interpretation with the speed of compilation.',
          'Understanding this process helps you interpret error messages. A syntax error is caught at compile time — the compiler cannot even parse your code. A runtime error occurs during execution when something unexpected happens (dividing by zero, accessing a non-existent index). A logic error produces wrong results but no crash — the hardest kind to find.',
          'When your programme runs slowly, knowing whether the bottleneck is compilation, interpretation, or a specific hot loop guides your optimisation strategy. The compilation process is not just a technical detail — it is a window into how the computer thinks about your code.',
        ],
        keyTerms: [
          {
            term: 'Compiler',
            definition:
              'A programme that translates entire source code into machine code before execution.',
          },
          {
            term: 'Interpreter',
            definition: 'A programme that reads and executes source code line-by-line at runtime.',
          },
          {
            term: 'Bytecode',
            definition: 'An intermediate representation of code, between source and machine code.',
          },
          {
            term: 'Syntax Error',
            definition:
              "An error detected at compile time when code violates the language's grammatical rules.",
          },
        ],
      },
      {
        id: 'your-first-programme',
        title: 'Your First Programme',
        subtitle: 'Writing, running, and understanding Hello World',
        readingTime: 4,
        content: [
          'Every programmer\'s journey begins with the same landmark: a programme that displays the words "Hello, World!" on the screen. This tradition stretches back to Brian Kernighan\'s 1972 tutorial on the B programming language. It is a rite of passage, not because it is impressive, but because it is the simplest possible demonstration that your tools are working and you understand the minimum required syntax.',
          'In Python, this programme is a single line: print("Hello, World!"). In Java, it requires several lines wrapping a class definition and a main method. In C, you must include a header file, define a main function, and call printf. These differences reveal each language\'s philosophy. Python prizes simplicity and minimal ceremony. Java enforces a class-based structure even for the simplest programmes. C exposes you immediately to the concept of libraries and functions.',
          'Beyond the tradition, Hello World teaches you several real things. You learn how to create a file with the correct extension. You learn how to invoke the compiler or interpreter from the command line or an IDE. You learn what output looks like — where it appears and in what format. You learn to distinguish between a programme that runs but produces wrong output and one that fails to run at all.',
          "The next step after Hello World is typically to make the programme interactive — to ask for the user's name and greet them personally. This introduces the concept of input: reading data that the user provides at runtime. Combining output (print) and input (in Python, the input() function) gives you the building blocks of interactive programmes.",
          'Errors are part of programming from the very first day. Misspell print as Print and Python will raise a NameError. Forget the closing parenthesis and you get a SyntaxError. This is not frustrating — it is educational. Reading error messages carefully is one of the most important skills a programmer can develop. The error message tells you what went wrong and, usually, exactly where.',
          'A good development environment — an editor or Integrated Development Environment (IDE) — helps you write, run, and debug programmes. Popular choices include Visual Studio Code, PyCharm, IntelliJ IDEA, and Eclipse. These tools provide syntax highlighting (colouring different parts of your code for readability), auto-completion, and integrated debugging. Choosing a good environment makes programming significantly more enjoyable.',
        ],
        keyTerms: [
          {
            term: 'Hello World',
            definition:
              'A traditional first programme that outputs a simple greeting, verifying the development environment works.',
          },
          {
            term: 'IDE',
            definition:
              'Integrated Development Environment — a software application providing tools for writing, running, and debugging code.',
          },
          {
            term: 'Output',
            definition:
              'Data produced by a programme, typically displayed to the user or written to a file.',
          },
          {
            term: 'Input',
            definition:
              'Data provided to a programme, typically from the user, a file, or a network.',
          },
        ],
      },
      {
        id: 'variables-and-data',
        title: 'Variables & Data',
        subtitle: 'Storing and naming information in memory',
        readingTime: 6,
        content: [
          'A variable is a named location in memory that holds a value. The name is a label you choose; the value is the data you store. This simple concept is foundational to almost every programme ever written. Without variables, you could not remember information between steps, process user input, or track the state of a computation.',
          'In Python, you create a variable with a simple assignment: age = 25. The name is age, and the value is the integer 25. Python allocates memory for this value and associates it with the name age. From that point on, wherever you write age in your code, Python looks up the current value stored there.',
          'Data types define the kind of value a variable holds and the operations that can be performed on it. The most common types are: integers (whole numbers like 42 or -7), floating-point numbers (decimals like 3.14159), strings (text like "Hello"), and booleans (the logical values True and False). Different languages handle types differently. Python is dynamically typed — a variable\'s type is determined at runtime by the value assigned to it. Java is statically typed — you must declare the type when you create the variable, and it cannot change.',
          "Naming variables well is a craft. A variable called x tells you nothing. A variable called numberOfStudentsEnrolled tells you exactly what it holds. Good names make code readable — not just by others, but by your future self returning to code written weeks ago. The general convention is to use descriptive names in either camelCase (numberOfStudents) or snake_case (number_of_students), depending on the language's style guide.",
          'Constants are a special case: values that should not change once set. In Python, the convention is to name constants in ALL_CAPS (MAX_RETRIES = 3) — the language does not enforce immutability, but the naming signals intent. In Java and C, the keyword final or const creates a truly immutable constant.',
          'Scope determines where a variable is accessible. A variable defined inside a function is local to that function — it exists only while the function is running and cannot be accessed from outside. A global variable, defined at the top level of a programme, can be accessed from anywhere. Using too many global variables makes programmes hard to reason about; good programming practice favours local, tightly-scoped variables.',
          'Understanding variables leads directly to understanding data flow — how information moves through your programme, transforming at each step. When you master variables, you have mastered the fundamental mechanism by which programmes remember and process information.',
        ],
        keyTerms: [
          {
            term: 'Variable',
            definition:
              'A named location in memory that stores a value which can change during programme execution.',
          },
          {
            term: 'Data Type',
            definition:
              'A classification of data that determines the kind of values it can hold and the operations that can be performed.',
          },
          {
            term: 'Scope',
            definition: 'The region of code within which a variable is accessible and visible.',
          },
          {
            term: 'Constant',
            definition:
              'A value that is assigned once and does not change during programme execution.',
          },
        ],
      },
      {
        id: 'input-and-output',
        title: 'Input & Output',
        subtitle: 'Communicating with the outside world',
        readingTime: 4,
        content: [
          'A programme that cannot receive information from the outside world and cannot communicate its results is of little practical use. Input and output (I/O) are the mechanisms through which programmes interact with users, files, networks, and other systems.',
          'Standard input is traditionally the keyboard. In Python, input("Enter your name: ") pauses the programme, displays the prompt, and waits for the user to type something and press Enter. Whatever they type is returned as a string. If you need a number, you must explicitly convert it: age = int(input("Enter your age: ")).',
          'Standard output is traditionally the screen. print() in Python writes its arguments to the screen followed by a newline. You can format output precisely using f-strings (f"Hello, {name}! You are {age} years old.") — a powerful feature that embeds expressions directly in string literals.',
          'File I/O allows programmes to read from and write to files on disk, enabling persistence — the ability to save data that survives beyond the programme\'s execution. In Python, open("data.txt", "r") opens a file for reading; open("results.txt", "w") opens one for writing. The with statement ensures the file is properly closed when you\'re done.',
          "Network I/O is how programmes communicate over the internet: sending HTTP requests to web APIs, receiving responses, and processing the data. Libraries like Python's requests package abstract the complexity of network communication into simple function calls.",
          "Error handling is critical in I/O operations. What if the file doesn't exist? What if the network is unreachable? What if the user enters text when a number is expected? Robust programmes anticipate these failures and handle them gracefully — displaying helpful messages rather than crashing.",
          'Understanding I/O is also about understanding buffering, encoding, and performance. Text files use encodings like UTF-8 to represent characters as bytes. Large files are read in chunks, not all at once, to avoid overwhelming memory. These details matter when building real applications that handle real data.',
        ],
        keyTerms: [
          {
            term: 'Standard Input',
            definition:
              'The default channel through which a programme receives data, typically the keyboard.',
          },
          {
            term: 'Standard Output',
            definition:
              'The default channel through which a programme sends output, typically the screen.',
          },
          {
            term: 'File I/O',
            definition: 'Operations for reading from and writing to files stored on disk.',
          },
          {
            term: 'f-string',
            definition:
              'A Python string literal prefixed with f that allows embedding expressions inside curly braces.',
          },
        ],
      },
    ],
  },
  {
    id: 'control-flow',
    title: 'CONTROL FLOW',
    color: 'violet',
    lessons: [
      {
        id: 'boolean-logic',
        title: 'Boolean Logic',
        subtitle: 'The mathematics of true and false',
        readingTime: 5,
        content: [
          'Boolean logic, named after mathematician George Boole, is the algebra of true and false values. It is the logical foundation of all computing. Every decision a computer makes — every branch, every condition, every filter — reduces ultimately to a boolean evaluation.',
          'A boolean expression evaluates to one of two values: True or False. The simplest boolean expressions are comparisons: 5 > 3 is True, 10 == 5 is False, "apple" != "orange" is True. Notice the double equals sign (==) for comparison, as distinct from the single equals (=) used for assignment — a common source of beginner bugs.',
          'Boolean operators combine simpler expressions into more complex ones. AND requires both operands to be true: True and False evaluates to False. OR requires at least one operand to be true: True or False evaluates to True. NOT negates a value: not True is False.',
          "These operators obey formal laws you can use to simplify expressions. De Morgan's laws state that not (A and B) equals (not A) or (not B), and not (A or B) equals (not A) and (not B). These transformations are not mere curiosities — they matter when optimising conditional expressions and when writing readable code.",
          'Short-circuit evaluation is an important feature of most languages. In a and b expression, if a is False, the language does not evaluate b — it knows the result must be False regardless. Similarly, in a or b, if a is True, b is not evaluated. This has practical implications: you can use short-circuit evaluation to guard against errors, such as checking if a list is non-empty before accessing its first element.',
          'Truth tables are a systematic way to understand all possible inputs and outputs of a boolean expression. For a two-variable expression, there are four combinations of inputs (TT, TF, FT, FF). Constructing a truth table for a complex expression lets you verify it behaves as intended for every case.',
          'Boolean logic extends beyond simple comparisons. Any value in Python has a boolean interpretation — called its "truthiness". Zero, empty strings, empty lists, and None are all falsy; non-zero numbers, non-empty strings and lists are truthy. This lets you write concise conditions like if username: instead of if username != "":.',
        ],
        keyTerms: [
          { term: 'Boolean', definition: 'A data type with exactly two values: True or False.' },
          {
            term: 'AND',
            definition: 'A boolean operator that returns True only when both operands are True.',
          },
          {
            term: 'OR',
            definition: 'A boolean operator that returns True when at least one operand is True.',
          },
          {
            term: 'Short-circuit Evaluation',
            definition:
              'An optimization where the second operand of AND/OR is not evaluated if the result is already determined by the first.',
          },
        ],
      },
      {
        id: 'if-else-decisions',
        title: 'If-Else Decisions',
        subtitle: 'Branching programme flow based on conditions',
        readingTime: 5,
        content: [
          'Decision-making is fundamental to intelligence — biological or artificial. An if-else statement allows your programme to choose between different paths of execution based on a condition. This is how programmes respond to different inputs, handle different states, and produce different outputs for different situations.',
          'The basic form is simple: if a condition is true, execute one block of code; otherwise (else), execute another. In Python, if score >= 50: print("Pass") else: print("Fail") makes the programme intelligent about the score. Without this, a programme can only ever do the same thing regardless of its input.',
          'The elif (else if) clause allows for multiple mutually exclusive conditions. If the first condition is false, check the second; if that is false, check the third; and so on. Only the first true branch executes. This is ideal for classifying values into categories: grades A, B, C, D, F based on ranges of scores.',
          'Nested if statements place conditions inside other conditions. If the outer condition is true, the inner condition is checked. This can model complex logic: if it is raining AND it is cold, then wear a raincoat and a jumper; if it is raining but not cold, wear just a raincoat. Nesting can become difficult to read if taken too deep — a common guideline is to avoid more than two or three levels of nesting.',
          'Guard clauses are a technique for improving readability. Instead of nesting all the "happy path" logic inside an if block, you check for error conditions early and return or raise an exception, keeping the main logic flat and readable. This is sometimes called "early return" style.',
          'Ternary expressions provide a compact one-line form of if-else for simple cases. In Python: result = "Pass" if score >= 50 else "Fail". This is concise when the condition and values are short; verbose when they are long. The priority is always readability.',
          'A common mistake is using assignment (=) instead of equality comparison (==) inside a condition. In Python, this is usually caught as a SyntaxError; in C, it may silently compile and produce a bug that is hard to find. Another common mistake is forgetting that conditions are boolean — writing if is_active == True: when if is_active: is equivalent and more idiomatic.',
        ],
        keyTerms: [
          {
            term: 'Conditional Statement',
            definition:
              'A statement that executes different code blocks based on whether a condition is true or false.',
          },
          {
            term: 'elif',
            definition:
              'A keyword meaning "else if", used to check additional conditions when the previous condition was false.',
          },
          {
            term: 'Guard Clause',
            definition:
              'An early check that returns or raises an exception, keeping the main logic flat and readable.',
          },
          {
            term: 'Ternary Expression',
            definition:
              'A compact inline conditional expression returning one of two values based on a condition.',
          },
        ],
      },
      {
        id: 'switch-statements',
        title: 'Switch Statements',
        subtitle: 'Efficient multi-way branching',
        readingTime: 4,
        content: [
          'When you have many mutually exclusive conditions based on the value of a single expression, a chain of if-elif statements can become unwieldy. The switch statement (called match-case in modern Python, switch-case in C/Java/JavaScript) offers a cleaner alternative — selecting from multiple cases based on a single value.',
          'The structure is intuitive: you specify an expression to test, then list the cases it might equal. When a matching case is found, its code block executes. A default case handles any value not explicitly matched — equivalent to the final else in an if-elif chain.',
          "In languages like C and Java, a critical feature called fall-through means execution continues from a matched case into the next one unless explicitly stopped with a break statement. Forgetting break is a common bug. Languages designed more recently — like Swift and Python 3.10's match — do not fall through by default, eliminating this gotcha.",
          'Python 3.10 introduced structural pattern matching with the match statement, which is significantly more powerful than a simple value switch. It can match against types, structures, and values simultaneously. A match statement can destructure a list, match specific fields of an object, or use guard conditions — capabilities that far exceed the simple switch found in older languages.',
          'Switch statements are most appropriate when the cases are clean, discrete values like command codes, day numbers, or status codes. When the conditions involve ranges or complex expressions, if-elif chains or dictionaries are often more suitable.',
          'An elegant alternative in some contexts is a dictionary dispatch: mapping values to functions. Instead of switching on a command name and calling different functions in each case, you store the functions in a dictionary and look them up directly. This approach is more extensible and avoids repetitive conditional code.',
        ],
        keyTerms: [
          {
            term: 'Switch Statement',
            definition:
              'A control structure that selects from multiple branches based on the value of a single expression.',
          },
          {
            term: 'Fall-through',
            definition:
              'Behaviour in some languages where execution continues from a matched case into subsequent cases without a break.',
          },
          {
            term: 'Pattern Matching',
            definition:
              'An advanced form of switching that matches values against structural patterns, not just equality.',
          },
          {
            term: 'Dictionary Dispatch',
            definition:
              'Using a dictionary to map values to functions, as an alternative to switch statements.',
          },
        ],
      },
      {
        id: 'for-loops',
        title: 'For Loops',
        subtitle: 'Repeating actions over sequences',
        readingTime: 5,
        content: [
          "Repetition is one of computers' greatest strengths. A task that would take a human hours — checking a million records, transforming ten thousand images, parsing gigabytes of text — a computer can do in seconds. The for loop is the primary mechanism for this kind of iteration: repeating a block of code a controlled number of times or over every element in a collection.",
          "In Python, for item in collection: iterates over every element in the collection, assigning each one in turn to item. This is called a for-each loop — the simplest and safest form. You cannot accidentally access the wrong index or iterate past the end of the collection. Python's for-each style is deliberately high-level.",
          'The range() function generates a sequence of numbers. for i in range(10): repeats ten times, with i taking values 0, 1, 2, ..., 9. range(1, 11) generates 1 through 10. range(0, 20, 2) generates even numbers from 0 to 18. This mirrors the traditional three-part for loop found in C-style languages: for (int i = 0; i < 10; i++).',
          'Nested loops place one loop inside another. To process a two-dimensional grid — like a spreadsheet or matrix — the outer loop iterates over rows and the inner loop over columns. For an n-by-n grid, the total number of iterations is n squared. Nested loops can grow expensive quickly; understanding their complexity is part of algorithmic thinking.',
          'Loop control statements modify the default flow. break immediately exits the innermost loop. continue skips the rest of the current iteration and moves to the next. Used judiciously, these make loops more efficient and expressive. Overused, they make code harder to follow.',
          'The enumerate() function is a Pythonic way to get both the index and the value during iteration: for index, item in enumerate(my_list):. The zip() function iterates over two collections simultaneously: for a, b in zip(list1, list2):. These patterns avoid error-prone manual index management.',
          'List comprehensions provide a concise syntax for creating a new list by transforming or filtering an existing one: [x * 2 for x in numbers if x > 0]. This is both more readable and often faster than an equivalent for loop with append(). Comprehensions can be extended to sets, dictionaries, and even generators.',
        ],
        keyTerms: [
          {
            term: 'For Loop',
            definition:
              'A control structure that repeats a block of code for each element in a sequence or a specified number of times.',
          },
          {
            term: 'Iteration',
            definition:
              'The process of repeating a set of instructions, typically over elements of a collection.',
          },
          {
            term: 'range()',
            definition: 'A Python function that generates a sequence of numbers for use in loops.',
          },
          {
            term: 'List Comprehension',
            definition:
              'A concise syntax for creating lists by applying an expression to each element of an iterable.',
          },
        ],
      },
      {
        id: 'while-loops',
        title: 'While Loops',
        subtitle: 'Repeating until a condition changes',
        readingTime: 5,
        content: [
          'While the for loop is ideal when you know how many iterations you need, the while loop is better when you do not know in advance — when you want to keep repeating until something changes. The while loop checks a condition before each iteration; as long as the condition is true, it continues.',
          'while user_input != "quit": keeps asking for input until the user decides to stop. while battery_level > 0: keeps simulating battery drain until it runs out. while not found: keeps searching a list until the target is located. These patterns cannot be expressed cleanly as for loops — they need the open-ended quality of while.',
          'The infinite loop — while True: — runs forever unless explicitly broken out of with a break statement. This pattern is common in event-driven programmes like servers and GUIs that wait indefinitely for input. It is entirely intentional; what matters is that there is a reliable exit condition inside the loop.',
          "The do-while loop, available in C, Java, and JavaScript (but not Python by default), guarantees the body executes at least once before the condition is checked. This is useful for menus where you want to display the options at least once before checking the user's choice. Python simulates this with while True: ... if condition: break.",
          'Loop variables that control while loops must be carefully managed. If the variable that the condition depends on never changes inside the loop, the loop runs forever — an infinite loop bug, often the cause of a programme becoming unresponsive. Good practice: ensure every while loop has a clearly identifiable path to termination.',
          'The sentinel value pattern uses a special value to signal the end of input. A programme might read numbers from the user until -1 is entered, with -1 as the sentinel. This is a clean way to handle variable-length input without knowing the count in advance.',
          'Performance matters in while loops. If the condition check is expensive — querying a database, making a network request — consider whether you can reduce the frequency of checks. Placing computationally expensive operations inside tight loops is a common performance bottleneck.',
        ],
        keyTerms: [
          {
            term: 'While Loop',
            definition:
              'A control structure that repeats a block of code as long as a condition remains true.',
          },
          {
            term: 'Infinite Loop',
            definition:
              'A loop that runs without termination, either by design (with a break exit) or as a bug.',
          },
          {
            term: 'Sentinel Value',
            definition: 'A special value used to signal the termination of a sequence of input.',
          },
          {
            term: 'Loop Termination',
            definition: 'The condition or mechanism that causes a loop to stop executing.',
          },
        ],
      },
      {
        id: 'nested-control',
        title: 'Nested Control',
        subtitle: 'Combining loops and conditions for complex logic',
        readingTime: 5,
        content: [
          'Real-world programmes rarely involve a single loop or a single condition. Complex logic typically requires combining control structures: loops inside conditions, conditions inside loops, loops inside loops. Understanding how to nest these structures — and when not to — is a mark of programming maturity.',
          'A common pattern is iterating over a collection and making a decision about each element. For example, to find all even numbers in a list, you loop over the list and use an if statement inside the loop to check each element. The loop handles iteration; the condition handles selection.',
          "Nested loops multiply. Two nested loops each running n times execute n squared iterations total. Three nested loops are n cubed. For small n this is fine; for large n, it becomes a serious performance problem. One of the fundamental skills of algorithmic thinking is recognising when an algorithm's complexity grows too quickly and finding a more efficient approach.",
          "Breaking out of nested loops is trickier than breaking out of a single loop. In Python, a break only exits the innermost loop. To exit multiple levels, you might use a flag variable (set found = True and check it in the outer loop's condition), raise an exception, or refactor the nested logic into a function and use return.",
          'Flattening nested control structures improves readability. Functions are the primary tool: extract the inner logic into a well-named function. Instead of a deeply nested block, the outer loop simply calls the function, and the function handles its own control flow. This is not premature optimisation — it is essential for maintainable code.',
          'State machines are a conceptual tool for managing complex control flow. A state machine defines a set of states and the transitions between them. The current state determines which code runs; inputs and events trigger transitions. Complex interactive systems — game characters, network protocols, user interfaces — are often best modelled as state machines, making the control flow explicit and manageable.',
        ],
        keyTerms: [
          {
            term: 'Nested Loop',
            definition:
              'A loop placed inside another loop, executing the inner loop completely for each iteration of the outer loop.',
          },
          {
            term: 'Complexity',
            definition:
              'A measure of how the time or space requirements of an algorithm grow with input size.',
          },
          {
            term: 'State Machine',
            definition:
              'A model of computation with a finite set of states and defined transitions between them.',
          },
          {
            term: 'Refactoring',
            definition:
              'Restructuring existing code without changing its behaviour, to improve readability and maintainability.',
          },
        ],
      },
    ],
  },
  {
    id: 'functions-scope',
    title: 'FUNCTIONS & SCOPE',
    color: 'green',
    lessons: [
      {
        id: 'defining-functions',
        title: 'Defining Functions',
        subtitle: 'Creating reusable, named blocks of code',
        readingTime: 5,
        content: [
          'A function is a named, reusable block of code that performs a specific task. Functions are the primary mechanism for abstraction in programming — they let you give a name to a computation, hiding its details and allowing it to be invoked simply by name.',
          'In Python, you define a function with the def keyword, followed by the function name and parentheses: def greet(): print("Hello!"). You call it by writing greet() anywhere in your programme. Each call executes the function body from the beginning to the end (or until a return statement).',
          'Why use functions? First, they eliminate repetition. If you need to validate an email address in ten places, write the validation once as a function and call it ten times. If the validation rules change, you update one place. Second, they make code readable. A well-named function is self-documenting: calculate_tax(income) tells you exactly what it does without reading the implementation.',
          "The docstring is a convention for documenting a function's purpose, parameters, and return value. Placed immediately after the def line as a string literal, it is accessible via the function's __doc__ attribute and displayed by help(). Writing good docstrings is part of professional programming practice.",
          'Pure functions are a concept from functional programming: a function is pure if it always produces the same output for the same input and has no side effects (does not modify any external state). Pure functions are easy to test, debug, and reason about. Striving for purity where practical leads to cleaner, more reliable code.',
          "Functions in Python are first-class objects — they can be assigned to variables, stored in data structures, passed as arguments to other functions, and returned as values. This makes Python's functions extraordinarily flexible and enables powerful patterns like callbacks, decorators, and functional programming idioms.",
          'Large programmes are organised as collections of functions, often grouped into modules and packages. Each function has a clear responsibility, a clear interface, and ideally no hidden dependencies. This principle — high cohesion within a function, loose coupling between functions — is the foundation of maintainable software architecture.',
        ],
        keyTerms: [
          {
            term: 'Function',
            definition: 'A named, reusable block of code that performs a specific task.',
          },
          {
            term: 'Abstraction',
            definition:
              'Hiding implementation details behind a simple interface, allowing complexity to be managed.',
          },
          {
            term: 'Docstring',
            definition:
              'A string literal immediately following a function definition that documents its purpose and usage.',
          },
          {
            term: 'Pure Function',
            definition:
              'A function that always returns the same output for the same input and has no side effects.',
          },
        ],
      },
      {
        id: 'parameters-arguments',
        title: 'Parameters & Arguments',
        subtitle: 'Passing data into functions',
        readingTime: 5,
        content: [
          'A function that always does exactly the same thing is useful but limited. Parameters allow functions to accept input, making them general and flexible. The same function can produce different results for different inputs.',
          'A parameter is the variable listed in the function definition: def add(a, b): defines parameters a and b. An argument is the actual value passed when calling the function: add(3, 5) passes arguments 3 and 5. This distinction — parameter in the definition, argument in the call — is a precise use of terminology worth mastering.',
          'Default parameter values allow arguments to be optional. def greet(name, greeting="Hello"): sets a default for greeting. Calling greet("Alice") uses the default; greet("Bob", "Hi") overrides it. Parameters with defaults must come after parameters without defaults in the function signature.',
          "Keyword arguments let the caller name the parameters explicitly: add(b=5, a=3). This makes calls self-documenting and allows arguments to be provided in any order. Keyword arguments are especially useful for functions with many optional parameters, like Python's print() which accepts sep, end, and file keywords.",
          "Variable-length argument lists allow a function to accept any number of positional arguments (*args) or keyword arguments (**kwargs). def log(*messages): can be called with any number of strings. def configure(**settings): accepts any keyword arguments. These patterns are used extensively in Python's standard library.",
          "Argument passing in Python works by object reference — or more precisely, by passing the value of the reference. For immutable types (integers, strings, tuples), this is effectively pass-by-value: the function cannot modify the caller's variable. For mutable types (lists, dictionaries), the function receives a reference to the same object and can modify it in place — potentially a source of subtle bugs if not understood.",
          'Type hints, introduced in Python 3.5, allow you to annotate parameters and return types: def add(a: int, b: int) -> int:. These hints are not enforced at runtime by default, but they improve documentation, enable static analysis tools to catch type errors, and make code clearer.',
        ],
        keyTerms: [
          {
            term: 'Parameter',
            definition:
              'A variable in a function definition that receives a value when the function is called.',
          },
          {
            term: 'Argument',
            definition: 'The actual value passed to a function when it is called.',
          },
          {
            term: 'Default Value',
            definition:
              'A value used for a parameter when no argument is explicitly provided by the caller.',
          },
          {
            term: 'Type Hint',
            definition:
              'An annotation in a function signature that indicates the expected type of parameters and return values.',
          },
        ],
      },
      {
        id: 'return-values',
        title: 'Return Values',
        subtitle: 'Functions that produce results',
        readingTime: 4,
        content: [
          'A function that accepts parameters and performs a computation becomes far more useful when it returns a result that the caller can use. The return statement exits the function and optionally passes a value back to the caller.',
          'In Python, return value sends value back. The caller can capture this: result = multiply(4, 7). Or use it directly: print(multiply(4, 7)). Or pass it to another function: print(square_root(multiply(a, b))). This ability to chain and compose functions is extraordinarily powerful.',
          'A function with no explicit return statement returns None in Python. This is appropriate for functions called purely for their side effects — printing output, modifying a list, writing to a file. A common beginner mistake is writing result = print("Hello") expecting to capture the text, but print() returns None.',
          'Multiple return values are natural in Python — the function returns a tuple, which the caller unpacks: def min_max(numbers): return min(numbers), max(numbers). Called as low, high = min_max(data), this feels native and readable. Technically a tuple is returned; unpacking is syntactic sugar.',
          'Early returns — returning before the end of the function — can simplify logic by handling edge cases first. If a function must validate its input, returning early on invalid input keeps the main computation clean and avoids deep nesting.',
          'Functions should ideally have a single, clear return type. A function that sometimes returns a number and sometimes returns None is called a "maybe type" — it forces every caller to handle both cases. Modern Python practice encourages using Optional[int] type hints to make this explicit, or raising exceptions instead of returning None for error conditions.',
          "Memoization is a technique of caching a function's return values for given inputs, so repeated calls with the same arguments skip the computation. Python's functools.lru_cache decorator applies memoization automatically. This is a significant optimisation for recursive or expensive pure functions.",
        ],
        keyTerms: [
          {
            term: 'Return Statement',
            definition:
              'A statement that exits a function and optionally passes a value back to the caller.',
          },
          {
            term: 'None',
            definition:
              'A Python singleton representing the absence of a value; returned by functions with no explicit return.',
          },
          {
            term: 'Tuple Unpacking',
            definition:
              'Assigning the elements of a tuple to multiple variables in a single statement.',
          },
          {
            term: 'Memoization',
            definition:
              "Caching a function's return values to avoid recomputing results for the same inputs.",
          },
        ],
      },
      {
        id: 'variable-scope',
        title: 'Variable Scope',
        subtitle: 'Where variables live and how long they last',
        readingTime: 5,
        content: [
          'Scope defines where a variable is visible and accessible in a programme. It is one of those concepts that trips up beginners but becomes intuitive with practice. Understanding scope is essential for writing code that behaves predictably.',
          'Python uses the LEGB rule to resolve names: Local, Enclosing, Global, Built-in. When you reference a variable, Python searches these scopes in order. A local variable in the current function takes precedence over a global variable with the same name. This shadowing behaviour can cause subtle bugs if not understood.',
          'Local scope is the function body. Variables defined inside a function are local — they exist only for the duration of that function call and are inaccessible from outside. Each call to a function creates a fresh local scope. Recursive functions use this: each recursive call has its own local scope with its own copies of the local variables.',
          'Global scope is the module level — variables defined outside any function. They persist for the lifetime of the programme. Accessing globals from inside a function is allowed, but modifying them requires the global keyword declaration. Overuse of global variables is considered poor practice because it creates hidden dependencies between functions.',
          'Enclosing scope arises with nested functions — functions defined inside other functions. The inner function can access variables from the outer function\'s scope. The nonlocal keyword allows the inner function to modify the enclosing variable. This pattern is used in closures — functions that "remember" their enclosing scope.',
          'A closure is a function that captures and retains references to variables from its enclosing scope even after the outer function has returned. Closures are used to create factory functions, maintain state without classes, and implement decorators. They are a powerful functional programming tool.',
          'Lifetime is related to scope. Local variables are created when the function is called and destroyed when it returns. Global variables persist until the programme ends. Understanding lifetime prevents errors from trying to access data that no longer exists.',
        ],
        keyTerms: [
          {
            term: 'Scope',
            definition: 'The region of code within which a variable is accessible.',
          },
          {
            term: 'LEGB Rule',
            definition: "Python's scope resolution order: Local, Enclosing, Global, Built-in.",
          },
          {
            term: 'Closure',
            definition:
              'A function that captures variables from its enclosing scope, retaining them after the outer function returns.',
          },
          {
            term: 'Global Variable',
            definition:
              'A variable defined at the module level, accessible throughout the programme.',
          },
        ],
      },
      {
        id: 'recursion',
        title: 'Recursion',
        subtitle: 'Functions that call themselves',
        readingTime: 6,
        content: [
          'Recursion is one of the most elegant and mind-bending concepts in programming: a function that calls itself. This self-reference allows certain problems to be expressed with remarkable clarity — problems that have a naturally recursive structure.',
          'Every recursive function has two essential components: a base case and a recursive case. The base case is a condition under which the function returns directly without calling itself — it is the stopping point. The recursive case breaks the problem into a smaller version of itself and calls the function recursively. Without a base case, recursion continues infinitely until the programme crashes with a stack overflow.',
          'The factorial function is the classic introduction. factorial(n) = n * factorial(n-1), with factorial(0) = 1 as the base case. This reads almost like the mathematical definition. Compare this to an iterative version using a loop — both correct, but the recursive version mirrors the mathematical structure.',
          'The Fibonacci sequence is another canonical example: each number is the sum of the two preceding ones. The naive recursive implementation is elegant but exponentially slow — it recomputes the same values many times. This is where memoization transforms an unusable O(2^n) algorithm into an efficient O(n) one.',
          'Recursion excels at problems with inherently recursive structure: traversing tree data structures, processing nested data (like JSON or XML), implementing divide-and-conquer algorithms (merge sort, quicksort, binary search), and exploring state spaces (solving mazes, generating permutations).',
          "The call stack is the mechanism that makes recursion work. Each function call pushes a frame onto the stack with the function's local variables and return address. When the function returns, its frame is popped. Deep recursion uses proportionally deep stack frames, which is why very deep recursion causes a stack overflow. Python's default recursion limit is 1000 levels.",
          'Tail recursion is a special case where the recursive call is the last operation in the function. Many languages (not Python by default) optimise tail recursion into iteration, eliminating the stack growth. Understanding when recursion can be replaced by iteration (and vice versa) is a key algorithmic skill.',
        ],
        keyTerms: [
          {
            term: 'Recursion',
            definition:
              'A technique where a function calls itself to solve a smaller version of the same problem.',
          },
          {
            term: 'Base Case',
            definition:
              'The condition under which a recursive function returns without making a further recursive call.',
          },
          {
            term: 'Call Stack',
            definition:
              'A data structure that tracks the active function calls; each call pushes a frame, each return pops one.',
          },
          {
            term: 'Stack Overflow',
            definition:
              'An error caused by excessive recursion exhausting the available call stack memory.',
          },
        ],
      },
      {
        id: 'higher-order-functions',
        title: 'Higher-Order Functions',
        subtitle: 'Functions as first-class values',
        readingTime: 5,
        content: [
          'In Python and many modern languages, functions are first-class objects. They can be assigned to variables, stored in lists, passed as arguments, and returned from other functions. Higher-order functions are those that take functions as arguments or return them as results.',
          'The built-in map() function applies a given function to every element of an iterable and returns an iterator of results. map(str.upper, words) converts every word to uppercase without writing an explicit loop. filter() applies a function that returns a boolean, keeping only the elements where the function returns True. sorted() accepts a key function to determine the sort order.',
          'Lambda functions — anonymous functions defined with the lambda keyword — are commonly used with higher-order functions for simple operations. sorted(students, key=lambda s: s.grade) sorts by grade without defining a named function. For anything non-trivial, a named function with a docstring is clearer.',
          "Decorators are one of Python's most powerful features, built directly on higher-order functions. A decorator is a function that wraps another function, adding behaviour before or after the wrapped function runs. @functools.lru_cache adds memoization. @staticmethod changes how a method works. Writing your own decorators reveals the depth of Python's function model.",
          'Partial application — using functools.partial — creates a new function with some arguments already filled in. multiply = lambda x, y: x * y; double = partial(multiply, 2). Now double(5) returns 10. This is a way to specialise general functions into more specific ones.',
          "Function composition — combining functions so the output of one becomes the input of the next — is a fundamental concept in functional programming. While Python doesn't have a built-in compose operator, it's trivial to write: compose(f, g)(x) = f(g(x)). Libraries like functools and itertools provide many tools for functional-style programming.",
          'Higher-order functions encourage thinking about computation as data transformation: start with raw data, apply a pipeline of transformations, and produce a result. This paradigm — popularised by functional languages and now widespread in Python, JavaScript, and Scala — leads to code that is concise, composable, and testable.',
        ],
        keyTerms: [
          {
            term: 'Higher-Order Function',
            definition:
              'A function that accepts functions as arguments or returns a function as a result.',
          },
          {
            term: 'Lambda Function',
            definition: 'An anonymous function defined inline with the lambda keyword.',
          },
          {
            term: 'Decorator',
            definition:
              'A higher-order function that wraps another function, adding behaviour before or after it runs.',
          },
          {
            term: 'Partial Application',
            definition:
              'Creating a new function by pre-filling some arguments of an existing function.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-structures',
    title: 'DATA STRUCTURES',
    color: 'amber',
    lessons: [
      {
        id: 'arrays-and-lists',
        title: 'Arrays & Lists',
        subtitle: 'Sequential collections and how to use them',
        readingTime: 5,
        content: [
          'An array or list is an ordered collection of items stored sequentially in memory. It is the most fundamental data structure in programming, used in virtually every non-trivial programme. Understanding lists deeply — their performance characteristics, their idioms, their edge cases — is foundational.',
          'In Python, lists are dynamic: they grow and shrink as needed. You create them with square brackets: numbers = [1, 2, 3, 4, 5]. You access elements by index: numbers[0] is 1 (indices start at 0). Negative indices count from the end: numbers[-1] is 5. Python raises an IndexError if you access an index outside the valid range.',
          'Slicing extracts a portion of a list: numbers[1:4] returns [2, 3, 4]. The slice is a new list; modifying it does not affect the original. Slicing is used extensively in Python for tasks like splitting data, extracting windows, and reversing sequences (numbers[::-1] reverses the list).',
          'Mutability means lists can be changed in place. append() adds to the end; insert() adds at a position; remove() deletes the first occurrence of a value; pop() removes by index. These operations have different performance characteristics: append and pop at the end are O(1) (constant time); insert or remove in the middle are O(n) (linear time) because elements must shift.',
          'Sorting is a common and important operation. list.sort() sorts in place; sorted(list) returns a new sorted list. Both accept a key argument for custom ordering and a reverse argument for descending order. Python uses Timsort — a hybrid merge/insertion sort — which is O(n log n) in the worst case and adaptive to partially-sorted data.',
          'Searching a list for a value is O(n) — you may have to examine every element. If you frequently need to check membership, consider a different data structure: a set checks membership in O(1) on average. If the list is sorted, binary search (via the bisect module) finds elements in O(log n).',
          'Lists of lists represent two-dimensional structures — grids, matrices, tables. Nested list comprehensions can process them concisely. NumPy arrays (in the scientific Python ecosystem) provide efficient multi-dimensional array operations and are the foundation of data science and machine learning in Python.',
        ],
        keyTerms: [
          {
            term: 'List',
            definition:
              'A mutable, ordered sequence of elements in Python, equivalent to a dynamic array.',
          },
          {
            term: 'Index',
            definition:
              'A numerical position within a sequence, starting from 0 for the first element.',
          },
          {
            term: 'Slice',
            definition: 'A sub-sequence extracted from a list using start:stop notation.',
          },
          {
            term: 'Time Complexity',
            definition:
              'A measure of how the time required for an operation grows with the size of the input.',
          },
        ],
      },
      {
        id: 'dictionaries-and-maps',
        title: 'Dictionaries & Maps',
        subtitle: 'Key-value storage for fast lookup',
        readingTime: 5,
        content: [
          'While a list is ordered by position (index), a dictionary is ordered by meaning (key). A dictionary stores key-value pairs, allowing you to look up any value instantly given its key. This is one of the most powerful and widely used data structures in programming.',
          'In Python, dictionaries use curly braces: person = {"name": "Alice", "age": 30, "city": "Accra"}. You access values by key: person["name"] returns "Alice". You add or update entries by assignment: person["email"] = "alice@example.com". You delete entries with del person["city"].',
          'Dictionary lookup is O(1) on average — regardless of how many entries the dictionary contains, looking up a key takes roughly the same time. This is achieved using a hash table internally: the key is transformed by a hash function into an array index where the value is stored. Collisions — when two keys hash to the same index — are handled by probing or chaining.',
          'Keys must be hashable — immutable types like strings, numbers, and tuples. Values can be anything: numbers, strings, lists, other dictionaries, functions. Dictionaries of dictionaries are common for representing structured data like JSON records.',
          'The get() method provides a safe way to access keys that might not exist: person.get("phone", "Not provided") returns "Not provided" instead of raising a KeyError. The items(), keys(), and values() methods return views that you can iterate over.',
          'Dictionary comprehensions mirror list comprehensions: {k: v for k, v in pairs}. The collections module provides useful dictionary variants: defaultdict initialises missing keys with a default; Counter counts occurrences of elements; OrderedDict (now redundant in Python 3.7+ where all dicts preserve insertion order) provides ordered operations.',
          'Dictionaries are the data structure behind many fundamental programming patterns: frequency counting, grouping data by category, caching (memoization), representing structured records, and implementing sparse matrices. Mastering dictionaries opens up a vast range of programming techniques.',
        ],
        keyTerms: [
          {
            term: 'Dictionary',
            definition:
              'A mutable mapping of unique keys to values, providing O(1) average-case lookup.',
          },
          {
            term: 'Hash Table',
            definition:
              'The internal data structure used by dictionaries, using a hash function to map keys to positions.',
          },
          {
            term: 'Key',
            definition: 'An immutable, unique identifier used to access a value in a dictionary.',
          },
          {
            term: 'Hash Function',
            definition:
              'A function that converts a key into an integer index for storage in a hash table.',
          },
        ],
      },
      {
        id: 'stacks-and-queues',
        title: 'Stacks & Queues',
        subtitle: 'Abstract data types for ordered access',
        readingTime: 5,
        content: [
          'Not all data structures are about random access. Some are designed to control the order in which items are accessed. Stacks and queues are two fundamental abstract data types with complementary access policies — LIFO and FIFO respectively.',
          'A stack follows Last In, First Out (LIFO) order. The last item added is the first item removed — like a stack of plates. The two core operations are push (add to the top) and pop (remove from the top). In Python, a list works naturally as a stack: append() pushes, pop() pops. The call stack — the mechanism that tracks function calls — is literally a stack.',
          'Stacks are used for: undo functionality (each action is pushed; undo pops and reverses the latest action), expression evaluation (parsing arithmetic or matching brackets), backtracking algorithms (maze solving, depth-first search), and implementing function call mechanisms.',
          "A queue follows First In, First Out (FIFO) order. The first item added is the first item removed — like a queue at a bank. The two core operations are enqueue (add to the back) and dequeue (remove from the front). Python's collections.deque (double-ended queue) is the correct structure for this — lists work but dequeuing from the front is O(n) due to element shifting.",
          'Queues are used for: task scheduling (a printer queue processes jobs in arrival order), breadth-first search (exploring a graph level by level), buffering data between producers and consumers, and event handling in graphical applications.',
          "A priority queue orders items by priority rather than by insertion time. The highest-priority item is dequeued first. Python's heapq module implements a min-heap, which efficiently supports priority queue operations in O(log n) time. Priority queues are used in Dijkstra's shortest path algorithm and operating system task scheduling.",
          'Double-ended queues (deques) support efficient push and pop at both ends. They generalise both stacks and queues and are useful for sliding window algorithms, palindrome checking, and implementing other data structures.',
        ],
        keyTerms: [
          {
            term: 'Stack',
            definition: 'A data structure following Last In, First Out (LIFO) order.',
          },
          {
            term: 'Queue',
            definition: 'A data structure following First In, First Out (FIFO) order.',
          },
          {
            term: 'Priority Queue',
            definition:
              'A data structure where each element has a priority and the highest-priority element is dequeued first.',
          },
          {
            term: 'Deque',
            definition:
              'A double-ended queue supporting efficient insertion and removal from both ends.',
          },
        ],
      },
      {
        id: 'linked-lists',
        title: 'Linked Lists',
        subtitle: 'Dynamic structures connected by pointers',
        readingTime: 6,
        content: [
          'An array stores elements contiguously in memory; a linked list stores elements as separate nodes, each containing the data and a reference (pointer) to the next node. This different structure creates different performance trade-offs — neither is universally better; each excels in different contexts.',
          'In a singly linked list, each node has a value and a next pointer. The list is accessed from the head (first node). Traversal is sequential: to reach the nth element, you must follow n pointers. There is no instant random access by index — traversal is O(n). This makes linked lists unsuitable as a replacement for arrays when random access is common.',
          'Where linked lists excel is insertion and deletion. To insert a node at a known position, you change a few pointers — O(1). To insert in the middle of an array, you must shift all subsequent elements — O(n). If your programme frequently inserts or deletes elements in the middle of a large collection, a linked list may be significantly faster.',
          "A doubly linked list adds a prev pointer to each node, enabling traversal in both directions and O(1) deletion without needing the preceding node. The trade-off is doubled memory usage for pointers. Python's collections.deque is implemented as a doubly linked list internally.",
          "A circular linked list has the last node's next pointer pointing back to the head, creating a ring structure. This is useful for implementing round-robin scheduling, circular buffers, and certain games where the sequence wraps around.",
          'Implementing a linked list from scratch (defining a Node class, writing insert, delete, search, and traversal methods) is a classic programming exercise. It reinforces understanding of object references, null pointer handling, and algorithm design. Most real Python code uses lists or deque, but understanding linked lists is essential for understanding higher-level data structures and algorithms.',
          "Many interview questions involve linked list manipulation: reversing a list, detecting a cycle (Floyd's tortoise-and-hare algorithm), finding the middle node, merging two sorted lists. These problems test understanding of pointer manipulation and in-place algorithm design.",
        ],
        keyTerms: [
          {
            term: 'Linked List',
            definition:
              'A data structure of nodes, each containing data and a pointer to the next node.',
          },
          {
            term: 'Node',
            definition:
              'An individual element in a linked list, containing data and one or more pointers.',
          },
          {
            term: 'Head',
            definition: 'The first node in a linked list, from which traversal begins.',
          },
          {
            term: 'Pointer',
            definition: 'A reference to the memory address where another value is stored.',
          },
        ],
      },
      {
        id: 'trees',
        title: 'Trees',
        subtitle: 'Hierarchical data structures',
        readingTime: 6,
        content: [
          'A tree is a hierarchical data structure composed of nodes connected by edges, with no cycles. A single root node sits at the top; every other node has exactly one parent and zero or more children. Trees model hierarchical relationships that appear everywhere in computing and the real world.',
          "The file system on your computer is a tree: the root directory contains folders which contain files and more folders. A company's organisational chart is a tree. An HTML document's DOM (Document Object Model) is a tree. Programming language parsers represent code as an Abstract Syntax Tree (AST). Trees are inescapable in computer science.",
          "A binary tree restricts each node to at most two children, conventionally called left and right. A binary search tree (BST) adds an ordering constraint: every value in the left subtree is less than the node's value, and every value in the right subtree is greater. This property makes search, insertion, and deletion O(log n) on a balanced tree — far better than the O(n) of an unordered list.",
          'Tree traversal visits every node in a defined order. In-order traversal (left, root, right) of a BST visits nodes in sorted order. Pre-order traversal (root, left, right) is used to serialize trees. Post-order traversal (left, right, root) is used in expression evaluation. Level-order traversal (breadth-first) visits nodes level by level using a queue.',
          "A balanced tree keeps its height proportional to log(n), ensuring O(log n) operations. An unbalanced tree degenerates to a linear chain in the worst case, giving O(n) operations. Self-balancing trees — AVL trees, Red-Black trees — automatically rebalance on insertion and deletion, maintaining O(log n) guarantees. Python's sortedcontainers library provides a sorted list with similar guarantees.",
          'Heaps are a special kind of tree stored as an array (using index arithmetic for parent-child relationships). A max-heap guarantees that every parent is larger than its children. A min-heap guarantees every parent is smaller. Heaps efficiently support finding the maximum/minimum element (O(1)) and insertion/deletion (O(log n)), making them the backbone of priority queues and heap sort.',
          'Tries (prefix trees) store strings by their character structure. Each path from root to a node represents a prefix of one or more strings. Tries enable extremely fast prefix searching and autocomplete functionality. They are used in spell-checkers, IP routing tables, and search engines.',
        ],
        keyTerms: [
          {
            term: 'Tree',
            definition:
              'A hierarchical data structure with a root node and child nodes, containing no cycles.',
          },
          {
            term: 'Binary Search Tree',
            definition:
              'A binary tree where left children are smaller and right children are larger than their parent.',
          },
          {
            term: 'Tree Traversal',
            definition: 'The process of visiting every node in a tree in a specific order.',
          },
          {
            term: 'Heap',
            definition:
              'A tree-based structure that efficiently supports finding and removing the minimum or maximum element.',
          },
        ],
      },
      {
        id: 'hash-tables',
        title: 'Hash Tables',
        subtitle: 'The engine behind fast lookup',
        readingTime: 5,
        content: [
          "You have already encountered hash tables in the form of Python's dictionary. Now we examine the underlying mechanism that makes O(1) average-case lookup possible — one of the most important algorithmic ideas in computer science.",
          'A hash table is an array paired with a hash function. The hash function converts a key (often a string or number) into an integer, which is then taken modulo the array size to produce an index. The value is stored at that index. Lookup works identically: hash the key, compute the index, retrieve the value — all in constant time.',
          'Collisions occur when two different keys hash to the same index. No hash function is perfect; collisions are inevitable for any large enough dataset. Two main strategies handle them: chaining (each array slot holds a list of all key-value pairs that hash to that index) and open addressing (when a collision occurs, probe other slots until an empty one is found).',
          'The load factor is the ratio of stored entries to array capacity. As it approaches 1, collisions become frequent and performance degrades. Well-implemented hash tables resize (rehash) when the load factor exceeds a threshold (typically 0.7), allocating a larger array and reinserting all entries. This amortises the cost of resizing over many insertions.',
          "A good hash function distributes keys uniformly across the array, minimises collisions, and computes quickly. Poor hash functions create many collisions, degrading performance to O(n) in the worst case. Python's built-in hash() uses a randomised hash for security (preventing hash flooding attacks) — the seed changes each Python run.",
          'Hash tables underpin an enormous range of applications: implementing dictionaries and sets, database indexing, caching, symbol tables in compilers, and data deduplication. Understanding their internals helps you choose appropriate keys, anticipate edge cases, and understand why certain operations that seem like they should be fast are not.',
          'Designing a hash table from scratch — writing the hash function, handling collisions, implementing resize — is a rigorous programming exercise that deepens understanding of arrays, linked lists, and performance analysis. It is also a common technical interview challenge.',
        ],
        keyTerms: [
          {
            term: 'Hash Table',
            definition:
              'A data structure that maps keys to values using a hash function for O(1) average lookup.',
          },
          {
            term: 'Hash Function',
            definition:
              'A function that converts a key to an integer index, distributing entries across an array.',
          },
          {
            term: 'Collision',
            definition: 'When two different keys produce the same hash table index.',
          },
          {
            term: 'Load Factor',
            definition:
              'The ratio of stored entries to hash table capacity; high load factors degrade performance.',
          },
        ],
      },
    ],
  },
  {
    id: 'object-oriented',
    title: 'OBJECT-ORIENTED DESIGN',
    color: 'rose',
    lessons: [
      {
        id: 'classes-and-objects',
        title: 'Classes & Objects',
        subtitle: 'Modelling the world with types and instances',
        readingTime: 6,
        content: [
          'Object-oriented programming (OOP) is a paradigm that organises software around objects — entities that bundle together data (attributes) and behaviour (methods). Rather than writing a programme as a sequence of instructions, you model it as a collection of interacting objects, each responsible for its own state and behaviour.',
          'A class is a blueprint — a template that defines the attributes and methods all objects of that type will have. An object (also called an instance) is a specific realisation of that blueprint with actual values. The class Car defines that every car has a make, model, and speed, and can accelerate. A specific object — my_car = Car("Toyota", "Corolla") — is one particular car.',
          'In Python, classes are defined with the class keyword. The __init__ method is the constructor — it is called automatically when a new object is created and initialises its attributes. self refers to the specific object being created or operated on; it is always the first parameter of instance methods.',
          "Attributes store state. Instance attributes (like self.name) belong to a specific object and differ between instances. Class attributes (defined outside methods) are shared by all instances — useful for constants or default values. Methods define behaviour — functions that operate on the object's data.",
          'The __str__ method defines how the object is represented as a string — what print(my_object) shows. The __repr__ method provides a developer-oriented representation — ideally one that, when evaluated, recreates the object. Implementing these "dunder" (double underscore) methods integrates custom classes into Python\'s built-in mechanisms.',
          'Information hiding is a key OOP principle. Attributes prefixed with a single underscore (_attribute) are by convention private — not part of the public API. A double underscore (__attribute) triggers name mangling, making accidental access from outside the class harder. Python does not enforce privacy strictly, but the convention signals intent.',
          'Objects enable composition — building complex objects from simpler ones. A University object might contain a list of Department objects, each containing a list of Lecturer objects. This mirrors how we naturally think about systems and makes large programmes manageable by breaking them into self-contained, independently testable components.',
        ],
        keyTerms: [
          {
            term: 'Class',
            definition:
              'A blueprint defining the attributes and methods shared by all instances of that type.',
          },
          {
            term: 'Object/Instance',
            definition: 'A specific realisation of a class with its own data.',
          },
          {
            term: 'Constructor',
            definition:
              'A special method called when an object is created, initialising its state.',
          },
          {
            term: 'Method',
            definition: "A function defined inside a class that operates on the object's data.",
          },
        ],
      },
      {
        id: 'inheritance',
        title: 'Inheritance',
        subtitle: 'Extending and specialising classes',
        readingTime: 5,
        content: [
          'Inheritance allows a class (the subclass or child) to inherit attributes and methods from another class (the superclass or parent). The child can use everything the parent defines and can add new attributes/methods or override existing ones. This promotes code reuse and models "is-a" relationships.',
          'A Dog is an Animal. A SavingsAccount is a BankAccount. A Button is a Widget. These natural hierarchies map directly to inheritance. The Animal class defines eat() and sleep() behaviours common to all animals; the Dog class inherits these and adds bark(). This avoids rewriting common functionality.',
          'In Python, inheritance is declared in the class definition: class Dog(Animal):. The super() function calls a method from the parent class, allowing the child to extend rather than entirely replace parent behaviour. In __init__, calling super().__init__() ensures the parent is properly initialised before the child adds its specifics.',
          'Method overriding allows the child class to provide a different implementation of a method defined in the parent. The child version takes precedence when called on a child object. This is how specialisation works: the parent defines the general behaviour; children override it to be more specific.',
          "Multiple inheritance allows a class to inherit from more than one parent: class C(A, B). Python uses the C3 linearisation algorithm (MRO — Method Resolution Order) to determine which parent's method takes precedence when both define the same one. Multiple inheritance is powerful but complex; Python's alternative is mixins — classes designed specifically to be combined with others.",
          'The isinstance() function checks if an object is an instance of a given class or any of its parent classes. issubclass() checks the class hierarchy. These are used in code that needs to handle different types differently — though overuse often signals that polymorphism should be used instead.',
          'The pitfalls of deep inheritance hierarchies are well documented. When a class inherits from a class that inherits from a class... deep chains become hard to follow, changes propagate unpredictably, and testing becomes complex. Modern object-oriented design often favours composition over inheritance: "has-a" instead of "is-a".',
        ],
        keyTerms: [
          {
            term: 'Inheritance',
            definition:
              'A mechanism where a child class acquires attributes and methods from a parent class.',
          },
          {
            term: 'Subclass',
            definition: 'A class that inherits from another class (its superclass).',
          },
          {
            term: 'Method Overriding',
            definition:
              'Providing a different implementation of a parent class method in a child class.',
          },
          {
            term: 'super()',
            definition:
              'A function that calls a method from the parent class within the child class.',
          },
        ],
      },
      {
        id: 'polymorphism',
        title: 'Polymorphism',
        subtitle: 'One interface, many implementations',
        readingTime: 5,
        content: [
          'Polymorphism — from the Greek for "many forms" — is the ability of different objects to be treated through the same interface. A function that works with a parent class type also works with any subclass. This is one of OOP\'s most powerful features: it enables extensible, decoupled code.',
          'Consider a draw() method defined on a Shape base class, overridden in Circle, Rectangle, and Triangle. Code that calls shape.draw() works correctly regardless of which specific shape it receives — Python calls the appropriate version based on the actual type. Adding a new shape requires only defining a new subclass; the calling code need not change.',
          'Python achieves polymorphism through duck typing: "If it walks like a duck and quacks like a duck, it is a duck." Python does not check an object\'s type before calling a method — it simply calls the method and trusts the object to respond appropriately. This is more flexible than type-checked polymorphism in Java or C++.',
          "Operator overloading is polymorphism at the operator level. By defining dunder methods, classes can respond to operators. A Vector class with __add__ can use + to add vectors. A Matrix class with __mul__ can use * for matrix multiplication. Python's built-in types are all implemented this way — len() calls __len__, iteration calls __iter__.",
          "Abstract base classes (from the abc module) define a required interface without providing an implementation. Subclasses must implement all abstract methods or they cannot be instantiated. This enforces a contract — any class claiming to be a Shape must implement draw() and area(). ABCs bridge the gap between Python's duck typing and the explicitness of interface-based design.",
          'Polymorphism reduces coupling — the calling code does not need to know the specific type of the object it is working with. This makes systems extensible: new types can be added without modifying existing code (the Open/Closed Principle). It also simplifies testing: you can pass mock objects that implement the same interface.',
          'The Liskov Substitution Principle states that any object of a superclass should be replaceable by an object of a subclass without breaking the programme. Violating this — writing a subclass that behaves in unexpected ways compared to its parent — is a sign of a flawed inheritance hierarchy.',
        ],
        keyTerms: [
          {
            term: 'Polymorphism',
            definition:
              'The ability of different objects to be treated through the same interface, with each responding in its own way.',
          },
          {
            term: 'Duck Typing',
            definition:
              "A Python approach where an object's suitability is determined by its methods and attributes, not its type.",
          },
          {
            term: 'Operator Overloading',
            definition:
              'Defining how built-in operators behave for custom classes using dunder methods.',
          },
          {
            term: 'Abstract Base Class',
            definition:
              'A class that defines a required interface but cannot be instantiated directly.',
          },
        ],
      },
      {
        id: 'encapsulation',
        title: 'Encapsulation',
        subtitle: 'Hiding implementation details',
        readingTime: 4,
        content: [
          'Encapsulation is the practice of bundling data and the methods that operate on it within a class, and controlling access to that data from the outside world. It is about drawing clear boundaries: this is what you can interact with from outside; this is the internal machinery you should not touch.',
          "The motivation is protection and flexibility. If external code manipulates an object's internal data directly, any change to the internal structure breaks that code. By forcing access through a defined interface (public methods), you can change the internals freely without breaking callers — as long as the public interface remains consistent.",
          'In Python, encapsulation is enforced by convention more than by the language. A single underscore prefix (_attribute) signals "this is internal; use at your own risk." A double underscore prefix (__attribute) triggers name mangling — accessing it from outside is still possible but requires knowing the mangled name, discouraging casual access.',
          "Properties are Python's mechanism for controlled attribute access. The @property decorator creates a method that is accessed like an attribute: circle.area instead of circle.area(). The @setter decorator creates a controlled write path. This allows validation, computed attributes, and future implementation changes without changing the calling API.",
          "Getters and setters — explicit methods for reading and writing attributes — are the standard pattern in Java. Python's properties achieve the same goal more elegantly. The principle is the same: do not let external code manipulate internal state arbitrarily.",
          'Information hiding is a broader concept than just attribute privacy. It also means hiding implementation decisions: whether a value is computed or cached, whether data is stored in a list or a dictionary, whether a computation is done eagerly or lazily. Good encapsulation means the caller does not know and does not need to know these details.',
          'Encapsulation works together with the other OOP principles. Inheritance is only safe when the parent class encapsulates its internals properly. Polymorphism is only reliable when each class encapsulates its implementation behind a consistent interface. Together, these principles form the foundation of maintainable object-oriented design.',
        ],
        keyTerms: [
          {
            term: 'Encapsulation',
            definition:
              'Bundling data and methods within a class and controlling external access to internal state.',
          },
          {
            term: 'Property',
            definition:
              'A Python mechanism for controlled attribute access using @property and @setter decorators.',
          },
          {
            term: 'Information Hiding',
            definition:
              'Concealing implementation details behind a public interface to reduce coupling.',
          },
          {
            term: 'Public Interface',
            definition: 'The set of methods and attributes intended for use by external code.',
          },
        ],
      },
      {
        id: 'interfaces-abstract-classes',
        title: 'Interfaces & Abstract Classes',
        subtitle: 'Contracts for class behaviour',
        readingTime: 5,
        content: [
          'As programmes grow larger and involve more collaboration, it becomes important to define contracts: "any class that wants to be used in this context must implement these methods." Interfaces and abstract classes are the mechanisms for specifying and enforcing such contracts.',
          'In Python, the abc (Abstract Base Classes) module provides these tools. An abstract class is defined by inheriting from ABC and marking certain methods with @abstractmethod. Any subclass that does not implement all abstract methods raises a TypeError when instantiated — enforcing the contract at class creation time.',
          'Why are contracts valuable? Imagine you are writing a plugin system for a text editor. You want third-party developers to extend your editor with new features. By defining an abstract Plugin class with required methods (activate, deactivate, get_name), you tell developers exactly what to implement. Your core code interacts with Plugin objects, confident every concrete plugin fulfils the contract.',
          "Protocols — introduced in Python 3.8 via typing.Protocol — offer a lighter-weight alternative based on structural typing. Rather than requiring explicit inheritance from the protocol class, any class that happens to implement the required methods satisfies the protocol. This is closer to Go's interface system and aligns with Python's duck typing philosophy.",
          'The Template Method pattern is a design pattern that uses abstract classes elegantly. A base class defines the skeleton of an algorithm, with abstract methods for steps that subclasses must fill in. The overall structure is fixed; only specific steps vary. This separates "what" (the algorithm structure) from "how" (the specific implementation of each step).',
          "Abstract classes can have concrete methods — methods with a real implementation that subclasses inherit. This is different from an interface (in Java or C#), which can only have abstract methods. Python's approach is flexible: mix abstract and concrete methods as your design requires.",
          'Interface design is itself a skill. A good interface is minimal (only include what is truly necessary), cohesive (all methods relate to the same concept), and stable (changes to the interface break all implementations). Designing interfaces before implementations — a practice called interface-first design — clarifies your thinking and often reveals design problems early.',
        ],
        keyTerms: [
          {
            term: 'Abstract Class',
            definition:
              'A class with abstract methods that cannot be instantiated and must be subclassed.',
          },
          {
            term: 'Abstract Method',
            definition: 'A method declared in an abstract class that subclasses must implement.',
          },
          {
            term: 'Protocol',
            definition:
              'A Python type system construct for structural typing, where any class implementing the required methods satisfies the protocol.',
          },
          {
            term: 'Template Method Pattern',
            definition:
              'A design pattern where a base class defines an algorithm structure and subclasses fill in specific steps.',
          },
        ],
      },
    ],
  },
  {
    id: 'reliability-quality',
    title: 'RELIABILITY & QUALITY',
    color: 'teal',
    lessons: [
      {
        id: 'testing-fundamentals',
        title: 'Testing Fundamentals',
        subtitle: 'Verifying your programme works correctly',
        readingTime: 5,
        content: [
          'Software testing is the systematic process of evaluating a programme to ensure it behaves correctly. Testing is not a sign of distrust in your code — it is a professional discipline that separates programmes that appear to work from programmes that are known to work. Every significant piece of software is tested, and knowing how to test is as important as knowing how to code.',
          'The fundamental insight of testing is that you cannot verify correctness by inspection alone, particularly in large systems where interactions between components create emergent behaviours. Automated tests — programmes that check other programmes — provide a rigorous, repeatable verification mechanism.',
          'Manual testing involves a human running the programme and checking its behaviour against expectations. It is intuitive and catches obvious problems but is slow, inconsistent, and cannot scale to cover all combinations of inputs and states. Automated testing is faster, consistent, and can be run continuously as code changes.',
          'A test case specifies a scenario: given these inputs and preconditions, performing this action should produce this output. A failing test reveals a discrepancy between expected and actual behaviour — a bug. A passing test builds confidence. A comprehensive test suite that continues to pass after a change provides strong evidence that the change did not break existing functionality.',
          'Test coverage measures what proportion of the code is exercised by the test suite. 100% line coverage means every line was executed by at least one test. High coverage is necessary but not sufficient — tests can execute code without asserting on all possible outcomes. Branch coverage, which also measures coverage of every conditional branch, is more thorough.',
          'The test pyramid describes the ideal balance of test types. At the base are many fast, focused unit tests. In the middle are fewer integration tests that test components together. At the top are a small number of end-to-end tests that verify the whole system. Inverting the pyramid — relying heavily on slow end-to-end tests — leads to a slow, brittle test suite.',
          'Regression testing ensures that fixed bugs stay fixed. When you fix a bug, you write a test that would have caught it. This test becomes part of your suite, preventing the bug from silently returning in future changes. Building a regression test suite is how software teams maintain confidence in a growing codebase.',
        ],
        keyTerms: [
          {
            term: 'Test Case',
            definition:
              'A specification of inputs, execution conditions, and expected outputs for verifying a specific behaviour.',
          },
          { term: 'Test Coverage', definition: 'The proportion of code executed by a test suite.' },
          {
            term: 'Test Pyramid',
            definition: 'A guideline for balancing unit, integration, and end-to-end tests.',
          },
          {
            term: 'Regression Testing',
            definition:
              'Testing to ensure previously working functionality has not been broken by changes.',
          },
        ],
      },
      {
        id: 'unit-testing',
        title: 'Unit Testing',
        subtitle: 'Testing individual functions in isolation',
        readingTime: 5,
        content: [
          'Unit testing is the practice of testing individual units of code — typically functions or methods — in isolation. A unit test provides specific inputs, calls the function, and asserts that the output matches expectations. When the test passes, you know that function, in that specific scenario, works correctly.',
          "Python's unittest module provides a framework for writing and running unit tests. Test classes inherit from unittest.TestCase; test methods must be named starting with test_. The setUp() method runs before each test to create fresh state; tearDown() cleans up afterwards. The test runner discovers and runs all test methods, reporting passes and failures.",
          'pytest is the more popular testing framework in modern Python. Its syntax is simpler — test functions (not methods in a class) with plain assert statements. pytest provides excellent output, powerful fixtures for test setup, parametrised tests, and an extensive plugin ecosystem. Most Python projects today use pytest.',
          'Assertions are the heart of a test. They compare actual output to expected output and raise an error if they differ. assertEqual(actual, expected) checks equality. assertIsNone(result) checks for None. assertRaises(ValueError, function, argument) checks that a specific exception is raised. Choosing the right assertion makes test failures informative.',
          'Test-Driven Development (TDD) inverts the usual order: write the test before the code. The test fails (because the code does not exist yet). Write the minimum code to make the test pass. Refactor while keeping tests passing. This cycle — Red, Green, Refactor — produces code that is inherently testable, with tests that document intended behaviour.',
          'Fixtures provide reusable setup code. A fixture creates an object (a database connection, a user account, a populated list) that tests can use without repeating the setup. pytest fixtures are functions decorated with @pytest.fixture; tests declare them as parameters. Fixtures compose: a fixture can use other fixtures.',
          "Mocking substitutes real dependencies with controlled fakes. When testing a function that sends emails, you do not want to actually send emails — you want to verify the function calls the email service correctly. Python's unittest.mock module provides Mock and MagicMock objects that record calls and can be configured to return specific values. Mocking isolates units from their dependencies.",
        ],
        keyTerms: [
          {
            term: 'Unit Test',
            definition:
              'A test that verifies the behaviour of a single function or method in isolation.',
          },
          {
            term: 'Assertion',
            definition:
              'A statement in a test that checks whether an actual value matches an expected value.',
          },
          {
            term: 'TDD',
            definition:
              'Test-Driven Development — writing tests before code, then writing code to pass the tests.',
          },
          {
            term: 'Mocking',
            definition: 'Replacing real dependencies with controlled fake objects during testing.',
          },
        ],
      },
      {
        id: 'debugging',
        title: 'Debugging',
        subtitle: 'Finding and fixing programme defects',
        readingTime: 5,
        content: [
          'Debugging is the process of finding and correcting errors in a programme. It is an inescapable part of programming — no programmer, however experienced, writes bug-free code consistently. What distinguishes skilled programmers is not the absence of bugs but their ability to find and fix them efficiently.',
          'The first step is to reproduce the bug reliably. A bug you cannot reproduce cannot be debugged systematically. Find the minimal input that triggers the problem. Understand the conditions under which it occurs and does not occur. A reproducible bug is halfway fixed.',
          'Print debugging — inserting print() calls to display values at key points — is the simplest debugging technique and is often effective for simple bugs. The disadvantage is that you must remove the prints afterwards and may need to add many of them to narrow down the problem.',
          "A debugger is a tool that lets you pause programme execution at any point (a breakpoint), examine all variable values, and step through code line by line. Python's built-in debugger (pdb) can be invoked by inserting import pdb; pdb.set_trace() or using breakpoint() (Python 3.7+). IDEs like PyCharm and VS Code integrate graphical debuggers that are even easier to use.",
          'Stack traces — the output when an unhandled exception occurs — are invaluable for locating bugs. They show the exact sequence of function calls that led to the error, from the outermost call down to the failing line. Reading a stack trace from bottom to top (most recent call first) usually locates the problem quickly.',
          'Rubber duck debugging is a technique where you explain your code, line by line, to an inanimate object (traditionally a rubber duck). The act of articulating the logic often reveals the error — you notice the gap between what you think the code does and what it actually does. This works because explaining forces you to examine assumptions you normally glide over.',
          'Binary search debugging is systematic narrowing: if you do not know which of a hundred lines contains the bug, comment out the second half and check if the bug persists. If it does, the bug is in the first half; focus there. If it disappears, the bug is in the second half. Repeat until the culprit is isolated.',
        ],
        keyTerms: [
          {
            term: 'Debugger',
            definition:
              'A tool that allows pausing programme execution, inspecting variables, and stepping through code.',
          },
          {
            term: 'Breakpoint',
            definition: 'A marker in code where the debugger pauses execution for inspection.',
          },
          {
            term: 'Stack Trace',
            definition:
              'An error report showing the sequence of function calls at the moment an exception was raised.',
          },
          {
            term: 'Rubber Duck Debugging',
            definition:
              'A technique of explaining code line-by-line to an inanimate object to find logical errors.',
          },
        ],
      },
      {
        id: 'error-handling',
        title: 'Error Handling',
        subtitle: 'Building programmes that fail gracefully',
        readingTime: 5,
        content: [
          'Robust programmes anticipate that things will go wrong and handle failures gracefully. A programme that crashes on unexpected input, a missing file, or a network failure is not production-ready. Error handling is the set of techniques for detecting, responding to, and recovering from failures.',
          "Exceptions are Python's primary error-handling mechanism. When something goes wrong — dividing by zero, opening a non-existent file, parsing invalid JSON — Python raises an exception. If uncaught, the exception propagates up the call stack until it reaches the top level, causing the programme to crash with a stack trace.",
          'The try-except block catches exceptions. Code in the try block is attempted; if an exception occurs, the matching except block runs instead of crashing. Catching specific exception types — except ValueError — is better than bare except — except: — which catches everything including keyboard interrupts and system exits.',
          'The else clause of a try-except runs only if no exception occurred. The finally clause runs regardless of whether an exception occurred — ideal for cleanup (closing files, releasing resources). The with statement uses __enter__ and __exit__ to automate this: open("file.txt") as f: ensures the file is closed even if an exception occurs in the block.',
          'Raising exceptions — raise ValueError("Invalid input") — lets you signal errors in your own code. Custom exception classes (inheriting from Exception) communicate domain-specific error information. A well-designed exception hierarchy lets callers catch errors at the appropriate level of specificity.',
          'The distinction between expected and unexpected errors matters. A file not found when the user provides the path is expected — display a helpful message. An IndexError in a function that should never receive an empty list is unexpected — it is a programmer error and may warrant letting the exception propagate so the developer sees the stack trace.',
          'Defensive programming anticipates bad inputs at function boundaries. Validate inputs early, check preconditions, and fail fast with clear messages rather than producing wrong results silently. The principle: it is better to crash loudly at the point of error than to propagate incorrect data to a distant and confusing failure.',
        ],
        keyTerms: [
          {
            term: 'Exception',
            definition:
              'An event that disrupts normal programme flow, signalling that something unexpected occurred.',
          },
          {
            term: 'try-except',
            definition:
              'A block that attempts code and catches specified exceptions, preventing crashes.',
          },
          {
            term: 'raise',
            definition: 'A keyword that signals an exception condition in your own code.',
          },
          {
            term: 'Defensive Programming',
            definition:
              'Anticipating and guarding against invalid inputs and edge cases at function boundaries.',
          },
        ],
      },
      {
        id: 'code-review',
        title: 'Code Review',
        subtitle: 'Learning from collaborative feedback',
        readingTime: 4,
        content: [
          'Code review is the practice of having other developers examine your code before it is merged into the main codebase. It is one of the most effective quality assurance practices in software development — catching bugs, improving design, spreading knowledge, and enforcing standards.',
          'The mechanics are straightforward in modern development: you make changes in a branch, open a pull request (or merge request), and teammates review the differences before approving the merge. Every major technology company practices this: no code, from the most junior engineer to the CEO, enters the main codebase without review.',
          "Good reviews look beyond correctness. They consider: Is the code readable? Will the next developer understand it in six months? Are edge cases handled? Are there simpler ways to achieve the same result? Does the change introduce security vulnerabilities? Are the tests comprehensive? Is the change consistent with the codebase's conventions?",
          'Giving good feedback is a skill. Comments should be specific ("This loop can be replaced with a list comprehension") rather than vague ("This isn\'t how we do it"). They should explain the reasoning, not just the conclusion. They should distinguish between mandatory changes and suggestions. The tone should be collaborative, not adversarial — code review is about improving the code, not judging the author.',
          'Receiving feedback is equally important. The ability to take criticism professionally, separate your ego from your code, and genuinely consider alternative perspectives is a mark of a mature engineer. Not all feedback must be accepted, but it should all be genuinely considered. Discussing disagreements is how teams develop shared standards.',
          'Automated code review tools — linters, formatters, static analysers, and security scanners — provide instant, consistent feedback on mechanical issues. Tools like flake8 (Python style), black (formatting), mypy (type checking), and bandit (security) run automatically in CI pipelines, freeing human reviewers to focus on design and logic.',
          "Pair programming is an intensive form of continuous review where two developers work at one computer simultaneously — one writing, one reviewing in real time. It produces higher-quality code and accelerates knowledge transfer, though at the cost of two developers's time.",
        ],
        keyTerms: [
          {
            term: 'Code Review',
            definition:
              "A practice where developers examine each other's code changes before they are merged.",
          },
          {
            term: 'Pull Request',
            definition:
              'A request to merge changes from a branch into the main codebase, typically accompanied by a review.',
          },
          {
            term: 'Linter',
            definition:
              'A tool that automatically checks code for style, formatting, and potential errors.',
          },
          {
            term: 'Pair Programming',
            definition:
              'A technique where two developers work together at one computer, one writing and one reviewing.',
          },
        ],
      },
      {
        id: 'refactoring',
        title: 'Refactoring',
        subtitle: 'Improving code without changing behaviour',
        readingTime: 5,
        content: [
          'Refactoring is the disciplined process of restructuring existing code without changing its external behaviour. The programme before and after refactoring does exactly the same thing — but the code is clearer, simpler, more maintainable, or better structured. Refactoring is the practice of continuously improving code quality as understanding evolves.',
          'Code naturally accumulates complexity over time as requirements change, features are added, and shortcuts are taken under deadline pressure. This accumulated complexity — "technical debt" — slows down future development, increases the likelihood of bugs, and makes the codebase harder to understand. Refactoring pays down this debt.',
          'Martin Fowler\'s seminal book "Refactoring" catalogues specific, named refactorings: Extract Method (pull code out into a new function), Rename Variable (choose a more descriptive name), Replace Magic Number with Constant (give a raw number a name), Inline Temp (replace a temporary variable with its expression), and dozens more. Each is a small, safe, mechanical transformation.',
          "The precondition for safe refactoring is a comprehensive test suite. Tests confirm that the code's behaviour has not changed after refactoring. Without tests, refactoring is dangerous — you may introduce bugs while trying to improve structure. This is one of the strongest arguments for writing tests: they enable confident refactoring.",
          "Code smells are patterns that suggest the presence of deeper problems: long methods (doing too many things), large classes (violating single responsibility), duplicate code (violating DRY — Don't Repeat Yourself), deeply nested conditionals (hard to follow), and overly long parameter lists. Recognising code smells points you toward appropriate refactorings.",
          'The Red-Green-Refactor cycle of TDD builds refactoring into the development process: write a failing test (Red), write the minimum code to pass it (Green), then clean up the code while keeping tests green (Refactor). This ensures that refactoring happens continuously rather than in large, risky batches.',
          'Refactoring large codebases requires strategy. Automated refactoring tools in IDEs can rename variables, extract methods, and reorganise code safely across multiple files. Incremental refactoring — improving one area at a time, with tests verifying each step — is safer than "big bang" rewrites, which historically have high failure rates.',
        ],
        keyTerms: [
          {
            term: 'Refactoring',
            definition:
              'Restructuring existing code to improve its quality without changing its observable behaviour.',
          },
          {
            term: 'Technical Debt',
            definition:
              'The accumulated cost of shortcuts, poor design decisions, and deferred improvements in a codebase.',
          },
          {
            term: 'Code Smell',
            definition: 'A surface indicator of a deeper problem in the code structure.',
          },
          {
            term: 'DRY Principle',
            definition:
              "Don't Repeat Yourself — every piece of knowledge should have a single, authoritative representation in the codebase.",
          },
        ],
      },
    ],
  },
];

// Flat list of all lessons for easy lookup
export const allLessons = courseSections.flatMap((section) =>
  section.lessons.map((lesson) => ({
    ...lesson,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionColor: section.color,
  }))
);

export const totalLessons = allLessons.length;

export function getLessonBySlug(id: string) {
  return allLessons.find((l) => l.id === id) ?? null;
}

export function getLessonIndex(id: string) {
  return allLessons.findIndex((l) => l.id === id);
}

// Legacy export for compatibility
export const programmingTopics = courseSections.flatMap((s) =>
  s.lessons.map((l) => ({
    id: l.id,
    title: l.title,
    description: l.subtitle,
    imageUrl:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2128&auto=format&fit=crop',
    details: l.content[0],
    subtopics: l.keyTerms?.map((k) => k.term) ?? [],
  }))
);
