import type { Topic } from "../types";

const r = String.raw;

export const dataRepresentation: Topic = {
  slug: "data-representation",
  title: "Data representation",
  section: "Information representation",
  blurb: "Binary, hexadecimal, two's complement and file sizes.",
  notes: r`
## Binary and hexadecimal

In an 8-bit number the place values are 128, 64, 32, 16, 8, 4, 2, 1. To convert to denary, add the place values that have a 1.

**Example.** 01011010 is 64 + 16 + 8 + 2 = 90.

**Hexadecimal** uses the digits 0 to 9 and then A to F for 10 to 15. Each hex digit stands for exactly four bits, so split the byte into two halves:

| Binary | 1101 | 0110 |
|---|---|---|
| Hex | D | 6 |

Hex is easier for people to read, and less error-prone to copy, than long strings of binary. The computer still stores binary.

## Two's complement

Two's complement stores negative whole numbers. The leftmost bit has a **negative** place value: in 8 bits it is −128.

To write a negative number:

1. Write the positive number in binary.
2. Flip every bit.
3. Add 1.

**Example.** −20: start with 00010100, flip to 11101011, add 1 to get 11101100.

The range for 8 bits is −128 to 127.

## Adding in binary

Add column by column, carrying as you would in denary: 1 + 1 = 10, and 1 + 1 + 1 = 11. In 8-bit two's complement, a carry out of the last column is thrown away.

**Overflow** happens when the true answer does not fit in the bits available. Adding two positive numbers and getting a negative one is a sure sign.

## Units and file sizes

A **kibibyte** (KiB) is 1024 bytes. A **kilobyte** (kB) is 1000 bytes. Read which one the question uses.

For a bitmap image:

$$\text{size in bits} = \text{width} \times \text{height} \times \text{bits per pixel}$$

With $n$ bits per pixel you can have $2^n$ colours, so 256 colours need 8 bits. For sound, multiply the sampling rate, the sampling resolution, the number of seconds and the number of channels.

> **Where marks go missing:** convert colours to bits per pixel first. An image with 16 colours uses 4 bits per pixel, not 16.
`,
  summary: [
    "One hex digit = four bits.",
    "Two's complement: flip the bits, then add 1.",
    "8-bit two's complement runs from −128 to 127.",
    r`$2^n$ colours need $n$ bits per pixel.`,
  ],
  cards: [
    ["Hex for 1111 0001?", "F1"],
    ["Range of 8-bit two's complement?", "−128 to 127"],
    ["Bits per pixel for 64 colours?", "6"],
  ],
  questions: [
    {
      kind: "mcq", id: "data-m1", marks: 1,
      prompt: "The 8-bit number 11101100 is stored in two's complement. What is its denary value?",
      options: ["236", "−20", "−19", "−108"], answer: 1,
      solution: "−128 + 64 + 32 + 8 + 4 = −20. Reading it as an unsigned number gives 236.",
    },
    {
      kind: "mcq", id: "data-m2", marks: 1,
      prompt: "What is the binary number 10111101 in hexadecimal?",
      options: ["BD", "DB", "B13", "AD"], answer: 0,
      solution: "Split it into 1011 and 1101. These are 11 and 13, which are B and D, so the answer is BD.",
    },
    {
      kind: "mcq", id: "data-m3", marks: 1,
      prompt: "How many bytes are there in one kibibyte?",
      options: ["1000", "8", "8192", "1024"], answer: 3,
      solution: "The prefix kibi means 2¹⁰ = 1024. The prefix kilo means 1000.",
    },
    {
      kind: "written", id: "data-w1", marks: 4,
      prompt: `(a) Convert the denary number −75 into 8-bit two's complement. Show your working. [2]

(b) Add the binary number 01011010 to your answer. Give the result in denary. [2]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "75 written as 01001011, or a valid method using −128" },
        { id: "A1", type: "A", marks: 1, description: "10110101", dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: "Adds the two binary numbers, showing carries or the 8-bit sum" },
        { id: "A2", type: "A", marks: 1, description: "15 (from 00001111)", dependsOn: ["M2"] },
      ],
      solution: `**(a)** 75 is 01001011. Flip the bits: 10110100. Add 1: **10110101**.

**(b)** 10110101 + 01011010 = 1 00001111. The ninth bit is discarded, leaving 00001111, which is **15**. Check: −75 + 90 = 15.`,
      commonErrors: ["Flipping the bits but forgetting to add 1", "Keeping the ninth bit"],
    },
    {
      kind: "written", id: "data-w2", marks: 4,
      prompt: `A bitmap image is 1024 pixels wide and 768 pixels high. It uses 16 different colours.

Calculate the size of the image in kibibytes (KiB), ignoring any file header. Show your working.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "4 bits per pixel for 16 colours" },
        { id: "M2", type: "M", marks: 1, description: "1024 × 768 × their bits per pixel" },
        { id: "M3", type: "M", marks: 1, description: "Divides by 8 and by 1024" },
        { id: "A1", type: "A", marks: 1, description: "384 KiB", dependsOn: ["M1", "M2", "M3"] },
      ],
      solution: `16 colours need 4 bits per pixel, because 2⁴ = 16.

1024 × 768 × 4 = 3,145,728 bits. Divide by 8 to get 393,216 bytes, then by 1024 to get **384 KiB**.`,
      commonErrors: ["Using 16 bits per pixel", "Dividing by 1000 instead of 1024"],
    },
  ],
};

export const logicGates: Topic = {
  slug: "logic-gates",
  title: "Logic gates and circuits",
  section: "Hardware",
  blurb: "The six gates, truth tables, and turning words into logic.",
  notes: r`
## The six gates

| Gate | Output is 1 when |
|---|---|
| NOT | the input is 0 |
| AND | both inputs are 1 |
| OR | at least one input is 1 |
| NAND | the inputs are not both 1 |
| NOR | both inputs are 0 |
| XOR | the inputs are different |

NAND is AND followed by NOT. NOR is OR followed by NOT.

## Truth tables

A truth table lists every combination of inputs. With $n$ inputs there are $2^n$ rows, so three inputs need 8. Write the inputs in binary counting order (000, 001, 010, and so on) so you do not miss any.

For a circuit with several gates, add a column for each intermediate output and fill in one gate at a time. This also earns method marks if the final column has a slip.

## From words to logic

Look for the joining words:

- "both" or "and" suggests **AND**
- "either" or "or" suggests **OR**
- "is not" or "is off" suggests **NOT**
- "one but not both" suggests **XOR**

**Example.** "The heater (H) turns on if the room is cold (C = 1) and the window is not open (W = 1 means open)." This is H = C AND (NOT W).

Put brackets round each part before joining the parts together.

## Equivalent expressions

Two circuits are equivalent if their truth tables match. De Morgan's laws are useful to know:

- NOT (A AND B) is the same as (NOT A) OR (NOT B)
- NOT (A OR B) is the same as (NOT A) AND (NOT B)

> **Where marks go missing:** the NOT does not simply move inside the bracket. The AND or OR has to change too.
`,
  summary: [
    "XOR gives 1 when the inputs differ.",
    "NAND and NOR are AND and OR with the output inverted.",
    r`$n$ inputs need $2^n$ rows.`,
    "De Morgan: move the NOT inside and swap AND with OR.",
  ],
  cards: [
    ["Rows in a truth table with 4 inputs?", "16"],
    ["When does NOR give 1?", "Only when both inputs are 0."],
    ["NOT (A OR B) = ?", "(NOT A) AND (NOT B)"],
  ],
  questions: [
    {
      kind: "mcq", id: "logic-m1", marks: 1,
      prompt: "Which gate gives an output of 1 only when its two inputs are different?",
      options: ["OR", "NAND", "XOR", "NOR"], answer: 2,
      solution: "XOR (exclusive OR) gives 1 for inputs 0, 1 and 1, 0. OR also gives 1 when both inputs are 1.",
    },
    {
      kind: "mcq", id: "logic-m2", marks: 1,
      prompt: "Both inputs of a NAND gate are 1. What is the output?",
      options: ["0", "1", "The same as the previous output", "Undefined"], answer: 0,
      solution: "AND would give 1. NAND inverts it, so the output is 0. It is the only input pair for which NAND gives 0.",
    },
    {
      kind: "mcq", id: "logic-m3", marks: 1,
      prompt: "Which expression is equivalent to NOT (A OR B)?",
      options: ["(NOT A) OR (NOT B)", "A NAND B", "NOT A OR B", "(NOT A) AND (NOT B)"], answer: 3,
      solution: "By De Morgan's law, moving the NOT inside changes OR to AND. Both expressions give 1 only when A = 0 and B = 0.",
    },
    {
      kind: "written", id: "logic-w1", marks: 4,
      prompt: `An alarm system has three inputs:

- D = 1 when a door is open
- S = 1 when the system is switched on
- P = 1 when the panic button is pressed

The alarm (X) sounds if a door is open while the system is switched on, or if the panic button is pressed.

(a) Write a logic expression for X. [2]

(b) How many rows of the truth table have X = 1? Explain how you worked it out. [2]`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "D AND S" },
        { id: "B2", type: "B", marks: 1, description: "Joined correctly with OR P: X = (D AND S) OR P" },
        { id: "M1", type: "M", marks: 1, description: "Considers all 8 rows, or counts the P = 1 and P = 0 cases separately" },
        { id: "A1", type: "A", marks: 1, description: "5 rows", dependsOn: ["M1"] },
      ],
      solution: `**(a)** X = (D AND S) OR P

**(b)** There are 8 rows. In the 4 rows with P = 1 the alarm always sounds. In the 4 rows with P = 0 it sounds only when D = 1 and S = 1, which is 1 row. The total is 4 + 1 = **5**.`,
      commonErrors: ["Joining all three inputs with AND", "Counting the row D = S = P = 1 twice"],
    },
    {
      kind: "written", id: "logic-w2", marks: 3,
      prompt: `A circuit has the logic expression X = (A XOR B) AND (NOT C).

State every combination of A, B and C that gives X = 1. Explain your reasoning.`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "A XOR B is 1 only when A and B are different" },
        { id: "B2", type: "B", marks: 1, description: "C must be 0" },
        { id: "B3", type: "B", marks: 1, description: "Both rows and no others: A = 0, B = 1, C = 0 and A = 1, B = 0, C = 0" },
      ],
      solution: `The final gate is AND, so both parts must be 1. NOT C is 1 only when C = 0. A XOR B is 1 only when A and B are different.

So X = 1 for **A = 0, B = 1, C = 0** and **A = 1, B = 0, C = 0**, and for no other row.`,
      commonErrors: ["Including A = B = 1, which is OR rather than XOR", "Using C = 1"],
    },
  ],
};

export const databases: Topic = {
  slug: "databases",
  title: "Databases and SQL",
  section: "Databases",
  blurb: "Keys, relationships, normalisation and writing queries.",
  notes: r`
## Tables and keys

A **relational database** stores data in linked tables. Each row is a record (or tuple) and each column is an attribute.

- **Primary key:** an attribute, or set of attributes, that uniquely identifies each record.
- **Composite key:** a primary key made of two or more attributes.
- **Foreign key:** an attribute in one table that refers to the primary key of another.

**Referential integrity** means every foreign key value matches a primary key value that exists. It stops orphan records, such as an order for a customer who is not in the database.

## Normalisation

Normalisation reduces repeated data, so a fact is stored once and only has to be changed in one place.

| Form | Requirement |
|---|---|
| 1NF | no repeating groups; every value is atomic |
| 2NF | in 1NF, and no attribute depends on only part of the primary key |
| 3NF | in 2NF, and no non-key attribute depends on another non-key attribute |

A useful summary: every non-key attribute depends on the key, the whole key, and nothing but the key.

## Writing a query

A query is built from clauses in a fixed order:

~~~sql
SELECT Name, Price
FROM PRODUCT
WHERE Price < 50
ORDER BY Price ASC;
~~~

- **SELECT** chooses the columns
- **FROM** names the table
- **WHERE** filters the rows
- **ORDER BY** sorts, with ASC or DESC

Text values need quotation marks. Numbers do not.

## Joining tables

When the data you need is in two tables, join them where the keys match:

~~~sql
SELECT CUSTOMER.Name, ORDERS.OrderDate
FROM CUSTOMER
INNER JOIN ORDERS
ON CUSTOMER.CustomerID = ORDERS.CustomerID;
~~~

Write the table name before any attribute that appears in both tables.

> **Where marks go missing:** forgetting the ON condition. Without it, every row of one table is paired with every row of the other.
`,
  summary: [
    "A primary key identifies a record; a foreign key links to one.",
    "2NF removes part-key dependencies; 3NF removes non-key dependencies.",
    "Clause order: SELECT, FROM, WHERE, ORDER BY.",
    "Every join needs a matching condition.",
  ],
  cards: [
    ["What does referential integrity prevent?", "Foreign key values that do not match an existing primary key."],
    ["What does 3NF remove?", "Dependencies between non-key attributes."],
    ["Which clause filters rows?", "WHERE"],
  ],
  questions: [
    {
      kind: "mcq", id: "db-m1", marks: 1,
      prompt: "What is the purpose of a primary key?",
      options: ["To sort the records in a table", "To uniquely identify each record", "To encrypt the table", "To link to another table's records"], answer: 1,
      solution: "A primary key gives each record a unique identifier. Linking to another table is the job of a foreign key.",
    },
    {
      kind: "mcq", id: "db-m2", marks: 1,
      prompt: "A table is in first normal form. What has to be removed to put it into second normal form?",
      options: ["Dependencies on only part of the primary key", "Repeating groups", "Dependencies between non-key attributes", "All foreign keys"], answer: 0,
      solution: "2NF removes partial dependencies on a composite key. Repeating groups are removed for 1NF, and non-key dependencies for 3NF.",
    },
    {
      kind: "mcq", id: "db-m3", marks: 1,
      prompt: "Which SQL clause limits the results to rows that meet a condition?",
      options: ["ORDER BY", "FROM", "SELECT", "WHERE"], answer: 3,
      solution: "WHERE filters rows. SELECT chooses columns, FROM names the table, and ORDER BY sorts.",
    },
    {
      kind: "written", id: "db-w1", marks: 4,
      prompt: `A school database has these tables, with primary keys shown in bold:

- STUDENT(**StudentID**, Name, YearGroup)
- RESULT(**StudentID**, **Subject**, Score)

Write an SQL query to show the name and score of every student who scored more than 80 in Physics, with the highest score first.`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "SELECT with Name and Score only" },
        { id: "B2", type: "B", marks: 1, description: "Both tables, joined on StudentID (INNER JOIN … ON, or an equivalent WHERE condition)" },
        { id: "B3", type: "B", marks: 1, description: "Filters on Subject = 'Physics' AND Score > 80" },
        { id: "B4", type: "B", marks: 1, description: "ORDER BY Score DESC" },
      ],
      solution: `~~~sql
SELECT STUDENT.Name, RESULT.Score
FROM STUDENT
INNER JOIN RESULT
ON STUDENT.StudentID = RESULT.StudentID
WHERE RESULT.Subject = 'Physics'
AND RESULT.Score > 80
ORDER BY RESULT.Score DESC;
~~~`,
      commonErrors: ["Leaving out the join condition", "Forgetting DESC", "Missing the quotation marks around Physics"],
    },
    {
      kind: "written", id: "db-w2", marks: 4,
      prompt: "Explain what is meant by a primary key and a foreign key, and how a foreign key helps to enforce referential integrity.",
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "Primary key: attribute(s) that uniquely identify each record" },
        { id: "B2", type: "B", marks: 1, description: "Foreign key: attribute in one table that refers to the primary key of another table" },
        { id: "B3", type: "B", marks: 1, description: "A foreign key value must match an existing primary key value in the linked table" },
        { id: "B4", type: "B", marks: 1, description: "Consequence, e.g. an unmatched record cannot be added, or a linked record cannot be deleted or changed to leave orphans" },
      ],
      solution: `A **primary key** is an attribute, or set of attributes, that uniquely identifies each record in a table. A **foreign key** is an attribute in one table that refers to the primary key of another.

Referential integrity requires every foreign key value to match a primary key value that exists. The database can therefore reject an order for a customer who is not in the customer table, and stop a customer being deleted while orders still refer to them.`,
      commonErrors: ["Saying only that a foreign key 'links tables'", "Not explaining what the rule prevents"],
    },
  ],
};
