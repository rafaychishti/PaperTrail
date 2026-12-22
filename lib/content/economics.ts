import type { Topic } from "../types";

const r = String.raw;

export const scarcity: Topic = {
  slug: "scarcity-and-choice",
  title: "Scarcity, choice and opportunity cost",
  section: "Basic economic ideas",
  blurb: "The economic problem, opportunity cost, and production possibility curves.",
  notes: r`
## The economic problem

Resources are limited but wants are not. This is **scarcity**, and it forces every individual, firm and government to choose. Each choice answers three questions: what to produce, how to produce it, and for whom.

Resources are grouped into four **factors of production**:

- **Land:** natural resources. Its reward is rent.
- **Labour:** human effort. Its reward is wages.
- **Capital:** man-made goods used to produce other goods. Its reward is interest.
- **Enterprise:** organising the other three and taking risks. Its reward is profit.

## Opportunity cost

**Opportunity cost** is the next best alternative given up when a choice is made. It is one alternative, not everything you could have done instead.

If a government spends its budget on a hospital, and the next best use was a new road, the opportunity cost is the road.

## Production possibility curves

A **production possibility curve** (PPC) shows the maximum combinations of two goods an economy can produce when all its resources are fully and efficiently used.

| Position | Meaning |
|---|---|
| On the curve | resources fully and efficiently used |
| Inside the curve | some resources unemployed or used badly |
| Outside the curve | not reachable with current resources |

Moving **along** the curve means giving up some of one good to get more of the other. That is opportunity cost in a diagram.

## Shifts and shape

The curve **shifts outwards** when the quantity or quality of resources rises, for example through better training, new technology or a larger workforce. Using resources that were unemployed is a move from inside the curve towards it, not a shift.

The curve is usually bowed outwards because resources are not equally good at producing everything. As an economy specialises, it has to use less suitable resources, so opportunity cost rises.
`,
  summary: [
    "Scarcity means unlimited wants and limited resources.",
    "Opportunity cost is the next best alternative forgone.",
    "Along a PPC: opportunity cost. Outward shift: more or better resources.",
    "A bowed-out PPC shows rising opportunity cost.",
  ],
  cards: [
    ["Define opportunity cost.", "The next best alternative given up when a choice is made."],
    ["What does a point inside a PPC show?", "Unemployed or inefficiently used resources."],
    ["Name the four factors of production.", "Land, labour, capital and enterprise."],
  ],
  questions: [
    {
      kind: "mcq", id: "scar-m1", marks: 1,
      prompt: "A student turns down three hours of paid work at \\$15 an hour, her next best option, to attend a free lecture. What is the opportunity cost of attending?",
      options: ["Nothing, because the lecture is free", "\\$15", "The \\$45 she would have earned", "The cost of travelling to the lecture"], answer: 2,
      solution: "Opportunity cost is the next best alternative given up. She gives up 3 × \\$15 = \\$45 of wages, even though the lecture itself has no price.",
    },
    {
      kind: "mcq", id: "scar-m2", marks: 1,
      prompt: "What would shift an economy's production possibility curve outwards?",
      options: ["A fall in unemployment", "A rise in labour productivity", "A move from consumer goods to capital goods", "An increase in consumer demand"], answer: 1,
      solution: "Higher productivity improves the quality of labour, so the economy's maximum output rises. A fall in unemployment moves the economy from inside the curve towards it, without shifting the curve.",
    },
    {
      kind: "mcq", id: "scar-m3", marks: 1,
      prompt: "An economy is producing at a point inside its production possibility curve. What does this show?",
      options: ["Some resources are unused or used inefficiently", "Opportunity cost is rising", "The economy has grown", "The combination cannot be produced"], answer: 0,
      solution: "Points inside the curve are possible but below the maximum, so some resources are idle or poorly used.",
    },
    {
      kind: "written", id: "scar-w1", marks: 4,
      prompt: `An economy is on its production possibility curve. It increases output of capital goods from 100 to 120 units. Output of consumer goods falls by 40 units.

(a) Define opportunity cost and explain how this change illustrates it. [2]

(b) Calculate the opportunity cost of one extra unit of capital goods. [2]`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "Opportunity cost defined as the next best alternative forgone" },
        { id: "B2", type: "B", marks: 1, description: "Applies it: gaining capital goods means giving up consumer goods because resources are moved between them" },
        { id: "M1", type: "M", marks: 1, description: "40 ÷ 20" },
        { id: "A1", type: "A", marks: 1, description: "2 consumer goods", dependsOn: ["M1"] },
      ],
      solution: `**(a)** Opportunity cost is the next best alternative given up when a choice is made. All resources are already in use, so making 20 more capital goods means moving resources away from consumer goods. The 40 consumer goods given up are the opportunity cost.

**(b)** 40 ÷ 20 = 2 consumer goods for each extra capital good.`,
      commonErrors: ["Defining it as all alternatives rather than the next best one", "Dividing the wrong way round and giving 0.5"],
    },
    {
      kind: "written", id: "scar-w2", marks: 3,
      prompt: "Explain why a production possibility curve is usually drawn bowed outwards from the origin.",
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "Resources are not equally suited to producing both goods" },
        { id: "B2", type: "B", marks: 1, description: "As more of one good is made, less suitable resources have to be moved to it" },
        { id: "B3", type: "B", marks: 1, description: "So the opportunity cost of each extra unit increases" },
      ],
      solution: "Resources are not equally good at producing both goods. At first an economy can move the resources best suited to the new use, so little is given up. As it continues, it has to move resources that are less and less suitable, so each extra unit costs more of the other good. This rising opportunity cost makes the curve bow outwards.",
      commonErrors: ["Describing the shape without explaining it", "Explaining a shift of the curve instead of its shape"],
    },
  ],
};

export const elasticity: Topic = {
  slug: "price-elasticity-of-demand",
  title: "Price elasticity of demand",
  section: "The price system",
  blurb: "Calculating PED, what affects it, and the link to revenue.",
  notes: r`
## What it measures

**Price elasticity of demand (PED)** measures how strongly quantity demanded responds to a change in price.

$$\text{PED} = \frac{\%\text{ change in quantity demanded}}{\%\text{ change in price}}$$

A percentage change is the change divided by the **original** value, times 100. PED is normally negative, because price and quantity demanded move in opposite directions.

**Example.** Price rises from 20 to 22, a 10% rise. Quantity falls from 400 to 320, a 20% fall. So PED $= -20 \div 10 = -2$.

## Interpreting the number

Ignore the minus sign when you describe the size.

| Size of PED | Description | Meaning |
|---|---|---|
| greater than 1 | elastic | quantity changes by a larger percentage than price |
| equal to 1 | unitary | both change by the same percentage |
| less than 1 | inelastic | quantity changes by a smaller percentage than price |

## PED and total revenue

Total revenue is price × quantity.

- **Elastic demand:** a price cut raises revenue, and a price rise lowers it.
- **Inelastic demand:** a price rise raises revenue, and a price cut lowers it.
- **Unitary:** revenue stays the same.

This is why firms with inelastic demand can raise prices, and why governments often tax goods with inelastic demand.

## What makes demand elastic

- **Close substitutes:** the more there are, the easier it is to switch.
- **Share of income:** people react more when an item takes a large part of their income.
- **Necessity or luxury:** necessities tend to be inelastic.
- **Time:** demand becomes more elastic as people find alternatives.
- **How the market is defined:** one brand is more elastic than the whole product.

> **Where marks go missing:** naming a factor earns one mark. To earn the next, say how it changes the response to price.
`,
  summary: [
    "PED = % change in quantity demanded ÷ % change in price.",
    "Elastic: size above 1. Inelastic: size below 1.",
    "Inelastic demand: raising price raises revenue.",
    "More close substitutes make demand more elastic.",
  ],
  cards: [
    ["PED is −0.3. Elastic or inelastic?", "Inelastic. Quantity responds by a smaller percentage than price."],
    ["Demand is elastic and price rises. What happens to revenue?", "Total revenue falls."],
    ["Percentage change formula?", "Change ÷ original value × 100"],
  ],
  questions: [
    {
      kind: "mcq", id: "ped-m1", marks: 1,
      prompt: "The price of a good rises from \\$10 to \\$12. Quantity demanded falls from 200 to 170. What is the PED?",
      options: ["−1.33", "−0.75", "−15", "−0.6"], answer: 1,
      solution: "Quantity changes by −30 ÷ 200 = −15%. Price changes by 2 ÷ 10 = 20%. PED = −15 ÷ 20 = −0.75. Dividing the wrong way round gives −1.33.",
    },
    {
      kind: "mcq", id: "ped-m2", marks: 1,
      prompt: "A good has a PED of −0.4. What happens to total revenue if its price rises?",
      options: ["It falls", "It stays the same", "It falls to zero", "It rises"], answer: 3,
      solution: "Demand is inelastic, so quantity falls by a smaller percentage than price rises. Price × quantity therefore rises.",
    },
    {
      kind: "mcq", id: "ped-m3", marks: 1,
      prompt: "Which change would make demand for a product more price elastic?",
      options: ["More close substitutes become available", "It becomes a necessity", "Buyers have less time to respond", "It takes a smaller share of income"], answer: 0,
      solution: "With more close substitutes, buyers can switch easily when the price rises, so quantity demanded responds more. The other three make demand less elastic.",
    },
    {
      kind: "written", id: "ped-w1", marks: 5,
      prompt: `A café raises the price of a coffee from \\$4 to \\$5. The quantity sold each week falls from 500 to 450 cups.

(a) Calculate the price elasticity of demand and state what the value shows. [3]

(b) Calculate the change in the café's weekly revenue from coffee. [2]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Finds both percentage changes from original values: −10% and +25%" },
        { id: "A1", type: "A", marks: 1, description: "PED = −0.4 (accept 0.4)", dependsOn: ["M1"] },
        { id: "B1", type: "B", marks: 1, description: "Demand is price inelastic (follow through their value)", followThrough: true },
        { id: "M2", type: "M", marks: 1, description: "Finds revenue before and after: 4 × 500 and 5 × 450" },
        { id: "A2", type: "A", marks: 1, description: "Revenue rises by \\$250", dependsOn: ["M2"] },
      ],
      solution: `**(a)** Quantity: −50 ÷ 500 = −10%. Price: 1 ÷ 4 = +25%. PED = −10 ÷ 25 = −0.4. The size is below 1, so demand is price inelastic.

**(b)** Before: 4 × 500 = \\$2,000. After: 5 × 450 = \\$2,250. Revenue rises by \\$250 a week.`,
      commonErrors: ["Dividing by the new value instead of the original", "Putting the price change on top"],
    },
    {
      kind: "written", id: "ped-w2", marks: 4,
      prompt: "Explain two reasons why demand for one brand of bottled water is likely to be price elastic.",
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "Identifies a first valid reason, e.g. many close substitutes" },
        { id: "B2", type: "B", marks: 1, description: "Explains how it makes quantity demanded respond more strongly to price" },
        { id: "B3", type: "B", marks: 1, description: "Identifies a second, different valid reason, e.g. a single brand is narrowly defined, the brand itself is not a necessity, or it is easy to switch at once" },
        { id: "B4", type: "B", marks: 1, description: "Explains how the second reason makes demand respond more strongly to price" },
      ],
      solution: `**Close substitutes.** Other brands and tap water do almost the same job. If this brand raises its price, buyers can switch, so quantity demanded falls by a larger percentage.

**Narrow market definition.** People may need water, but they do not need this brand. They can keep drinking water while giving up this one, so demand for the brand responds much more than demand for water as a whole.`,
      commonErrors: ["Naming a factor without linking it to the response to price", "Giving the same reason twice in different words"],
    },
  ],
};

export const inflation: Topic = {
  slug: "inflation",
  title: "Inflation",
  section: "The macroeconomy",
  blurb: "Measuring the price level, causes of inflation, and its effects.",
  notes: r`
## What inflation is

**Inflation** is a sustained increase in the general price level. It lowers the purchasing power of money: the same amount buys less.

- **Deflation:** the general price level is falling.
- **Disinflation:** prices are still rising, but more slowly.

Falling inflation does not mean falling prices.

## Measuring it

A **consumer price index (CPI)** tracks the cost of a typical household's basket of goods and services. Each item has a **weight** that reflects its share of spending.

$$\text{index} = \frac{\sum (\text{weight} \times \text{price index})}{\sum \text{weights}}$$

The inflation rate is the percentage change in the index:

$$\text{inflation} = \frac{\text{new index} - \text{old index}}{\text{old index}} \times 100$$

If the index goes from 150 to 156, inflation is $\frac{6}{150} \times 100 = 4\%$. It is not 6%.

## Causes

**Demand-pull inflation** happens when total demand grows faster than the economy can supply. Causes include tax cuts, lower interest rates, and a rise in exports.

**Cost-push inflation** happens when firms' costs rise and they pass them on. Causes include dearer oil, higher wages without higher productivity, and a weaker currency that raises import prices.

## Nominal and real values

A **nominal** value is in current money. A **real** value is adjusted for inflation.

$$\text{real change} \approx \text{nominal change} - \text{inflation rate}$$

If wages rise by 3% and prices rise by 5%, real wages fall by about 2%.

## Effects

Inflation hurts people on fixed incomes and lowers the real value of savings when interest rates are below inflation. Borrowers can gain, because the real value of their debt falls. High inflation can also make exports less competitive and make firms unsure about investing.
`,
  summary: [
    "Inflation is a sustained rise in the general price level.",
    "Inflation rate = % change in the index, not the change in points.",
    "Demand-pull: too much demand. Cost-push: rising costs.",
    "Real change ≈ nominal change − inflation.",
  ],
  cards: [
    ["Disinflation?", "Prices still rise, but at a slower rate."],
    ["Name one cause of cost-push inflation.", "A rise in oil prices, wages or import prices."],
    ["Wages +4%, inflation 6%. Real wages?", "They fall by about 2%."],
  ],
  questions: [
    {
      kind: "mcq", id: "inf-m1", marks: 1,
      prompt: "A consumer price index rises from 125 to 130 in a year. What is the rate of inflation?",
      options: ["5%", "3.8%", "4%", "30%"], answer: 2,
      solution: "5 ÷ 125 × 100 = 4%. The index rose by 5 points, but the rate is measured against the starting value of 125.",
    },
    {
      kind: "mcq", id: "inf-m2", marks: 1,
      prompt: "Which event is most likely to cause cost-push inflation?",
      options: ["A cut in income tax", "A rise in the price of imported oil", "A fall in interest rates", "A rise in consumer confidence"], answer: 1,
      solution: "Oil is a cost for most firms, so a higher price raises production costs and pushes prices up. The other three raise total demand, which is demand-pull.",
    },
    {
      kind: "mcq", id: "inf-m3", marks: 1,
      prompt: "A worker's pay rises by 5% while prices rise by 7%. What happens to her real wage?",
      options: ["It rises by about 12%", "It rises by about 5%", "It does not change", "It falls by about 2%"], answer: 3,
      solution: "Real change ≈ 5% − 7% = −2%. She has more money but it buys about 2% less.",
    },
    {
      kind: "written", id: "inf-w1", marks: 4,
      prompt: `The table shows a simplified consumer price index. The base-year index is 100.

| Category | Weight | Price index this year |
|---|---|---|
| Food | 40 | 110 |
| Housing | 35 | 104 |
| Transport | 25 | 108 |

Calculate the consumer price index for this year and the rate of inflation since the base year.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Multiplies each weight by its index: 4400, 3640, 2700" },
        { id: "M2", type: "M", marks: 1, description: "Adds the products and divides by the total weight (100)" },
        { id: "A1", type: "A", marks: 1, description: "Index = 107.4", dependsOn: ["M1", "M2"] },
        { id: "B1", type: "B", marks: 1, description: "Inflation = 7.4% (follow through their index)", followThrough: true },
      ],
      solution: `40 × 110 = 4,400, 35 × 104 = 3,640 and 25 × 108 = 2,700. The total is 10,740.

10,740 ÷ 100 = **107.4**. The base year is 100, so prices have risen by **7.4%**.`,
      commonErrors: ["Taking a simple average of the three indices (107.3)", "Giving 107.4% as the inflation rate"],
    },
    {
      kind: "written", id: "inf-w2", marks: 4,
      prompt: "Explain the difference between demand-pull and cost-push inflation, giving one example of a cause of each.",
      scheme: [
        { id: "B1", type: "B", marks: 1, description: "Demand-pull: total demand grows faster than the economy's ability to supply" },
        { id: "B2", type: "B", marks: 1, description: "Valid demand-pull cause, e.g. tax cuts, lower interest rates, higher exports or government spending" },
        { id: "B3", type: "B", marks: 1, description: "Cost-push: higher production costs are passed on as higher prices" },
        { id: "B4", type: "B", marks: 1, description: "Valid cost-push cause, e.g. dearer oil or raw materials, higher wages, a weaker currency" },
      ],
      solution: `**Demand-pull** inflation starts with buyers. Total demand grows faster than output can, so prices are pulled up. A cut in income tax is one cause, because households have more to spend.

**Cost-push** inflation starts with producers. Their costs rise and they pass this on in higher prices. A rise in the price of oil is one cause, because it raises transport and energy costs for most firms.`,
      commonErrors: ["Giving examples without explaining the mechanism", "Using a demand-side example for cost-push inflation"],
    },
  ],
};
