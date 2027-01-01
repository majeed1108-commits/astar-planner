/* TEACH: full teaching lessons for Statistics 1 (WST01): models, data, probability, correlation,
   discrete random variables and the Normal distribution. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently.
   Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig } = window.TEACH_KIT;
const bell = (z) => Math.exp(-z * z / 2);
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-s1-mod.0": { mins: 15,
goal: "explain what a statistical model is for, describe how one is built and improved, and criticise a model using the context of the question.",
know: ["Probability as a number from 0 to 1.", "Discrete data are counted; continuous data are measured."],
parts: [
{ h: "Why model at all?", b: [
P("A shop wants to know how many umbrellas to stock. It can't count next month's customers, because they haven't come yet. So it uses past data to build a **model**: a probability distribution or equation that behaves roughly like real life. Then it can ask \"what if?\" cheaply."),
K("What a model gives you, and what it costs", ["For: quick, cheap, makes predictions, lets you test ideas without real risk, helps you understand what matters.", "Against: it simplifies, so it won't match reality exactly, and it only works if its assumptions are reasonable."]),
C("Which is the best reason for using a model to predict the lifetime of light bulbs?", ["Models are always accurate", "Testing every bulb until it fails would leave none to sell", "Light bulbs are all the same", "It avoids collecting any data"], 1, "It's specific to this situation. A model still needs real data, and it's never exact."),
] },
{ h: "The modelling cycle", b: [
P("Building a model is a loop. You don't get it right first time; you improve it by comparing it with reality."),
L("**Observe** a real-life problem.", "**Devise** a model, choosing what to simplify.", "**Predict** with the model.", "**Collect** real data.", "**Compare** the predictions with the data, using a statistical test.", "**Refine** the model, and go round again if needed."),
X("Foundation", "A bus company models the number of passengers at a stop. Describe how it could check and improve the model.", ["Use the model to predict the number of passengers in each half-hour.", "Count the actual passengers over several days.", "Compare the predicted and observed numbers, using a statistical test.", "If they don't match well, change the model (for example, use different averages for rush hour) and test it again."], "Predict, collect, compare, refine"),
] },
{ h: "Criticising a model", b: [
P("\"It's not accurate\" could be said of any model, so it scores nothing. A good criticism names something in **this** situation that the model gets wrong."),
W("The model is bad because it might be wrong.", "The model is unsuitable because, for example, it allows negative waiting times, which are impossible.", "Ask: what does the model allow that reality doesn't? Or what does reality do that the model ignores?"),
X("Exam", "The ages of people at a family swimming session are modelled by a Normal distribution with mean 25 years and standard deviation 14 years. Give one reason why this may not be suitable.", ["A Normal distribution is symmetrical with one peak. At a family session there are likely to be two groups, children and parents, so there may be two peaks.", "Another valid reason: zero is less than 2 standard deviations below the mean (\\(25 \\div 14 = 1.79\\)), so the model predicts a noticeable proportion of negative ages, which is impossible."], "For example, two peaks (children and parents), or negative ages"),
X("A*", "A taxi firm models its fares by \\(F = 3 + 1.5d\\) pounds, where \\(d\\) is the distance in km. State what 3 and 1.5 represent, and give one situation where the model would give a poor prediction.", ["3: a fixed charge of £3, before any distance is travelled.", "1.5: each extra kilometre adds £1.50.", "The model depends only on distance. A journey in heavy traffic takes longer and may cost more, so the prediction would be too low."], "£3 fixed charge, £1.50 per km; poor in heavy traffic, for example"),
C("Which of these is **continuous** data?", ["The number of cars in a car park", "Shoe size", "The time taken to park", "The colour of cars"], 2, "Time is measured and can take any value in a range. Shoe sizes go up in fixed steps, and colour isn't numerical at all."),
] } ],
sum: ["A model is a simplified description used to make predictions.", "Cycle: observe, devise, predict, collect data, compare, refine.", "Advantages: quick, cheap, safe. Disadvantage: simplified, so not exact.", "Criticisms must use the context.", "A parameter in a model has a meaning and units: be ready to state it."] },

"ma-s1-data.0": { mins: 20,
goal: "draw and read histograms using area, find bar sizes in centimetres, estimate frequencies in part of a class, and read stem and leaf diagrams.",
know: ["Area of a rectangle.", "Frequency means how many.", "Scaling up and down with ratios."],
parts: [
{ h: "Why area, not height?", b: [
P("Suppose 20 people wait 0 to 5 minutes and 20 wait 5 to 25 minutes. Draw both bars 20 high and the second looks far more important, because it is four times as wide. But it's the same number of people, just spread thinly. To be fair, we make the **area** show the frequency. So the height must be frequency ÷ width, called the **frequency density**."),
K("Histograms", ["Frequency density \\(= \\dfrac{\\text{frequency}}{\\text{class width}}\\)", "Area of a bar is proportional to its frequency.", "Continuous data: no gaps between bars."]),
V(400, 220, "Histogram with bars 0 to 5 at density 4 and 5 to 25 at density 1, each representing 20 people", "<rect class=\"shade\" x=\"50\" y=\"40\" width=\"65\" height=\"140\"/><rect class=\"shade2\" x=\"115\" y=\"145\" width=\"260\" height=\"35\"/>" + zig([[50, 180], [50, 40], [115, 40], [115, 180]], "c1") + zig([[115, 145], [375, 145], [375, 180]], "c2") + ln(50, 180, 385, 180, "ax") + ln(50, 180, 50, 20, "ax") + tx(82, 105, "20") + tx(245, 168, "20") + tx(40, 45, "4", "m", "end") + tx(40, 149, "1", "m", "end") + tx(50, 197, "0", "m") + tx(115, 197, "5", "m") + tx(375, 197, "25", "m") + tx(215, 212, "waiting time (min)", "m"), "Both bars represent 20 people. The areas are equal: 5 × 4 and 20 × 1."),
N("A class \\(20 \\leq t < 35\\) has frequency 45. Find its frequency density.", 3, "\\(3\\)", "Width 15, so \\(45 \\div 15 = 3\\)."),
W("The class \"10 to 14\" for lengths measured to the nearest cm has width 4.", "Its boundaries are 9.5 and 14.5, so its width is 5.", "A length of 9.7 rounds to 10, so it belongs in this class. When the classes have gaps between them, close the gaps by going halfway."),
] },
{ h: "Bars measured in centimetres", b: [
P("Examiners like to give you one bar's width and height in cm and ask for another's. Work with two separate scales: one for widths, one for heights. **Width on paper** goes with class width. **Height on paper** goes with frequency density."),
X("Exam", "In a histogram, the class \\(10 \\leq x < 14\\) has frequency 24 and is drawn 2 cm wide and 9 cm high. Another class is \\(20 \\leq x < 30\\) with frequency 40. Find the width and height of its bar.", ["Width: 4 units are drawn as 2 cm, so 10 units are drawn as 5 cm.", "Frequency densities: \\(24 \\div 4 = 6\\) and \\(40 \\div 10 = 4\\).", "Height: density 6 is drawn as 9 cm, so density 1 is 1.5 cm and density 4 is 6 cm.", "Check by area: \\(2 \\times 9 = 18\\) cm² for 24 is 0.75 cm² each. \\(5 \\times 6 = 30\\) cm² for 40 is 0.75 each. Correct."], "5 cm wide, 6 cm high"),
P("The area route works as a method too: each item takes 0.75 cm², so 40 items need 30 cm², and \\(30 \\div 5 = 6\\) cm."),
C("Two bars represent the same frequency. The second is twice as wide. Its height is:", ["twice as big", "the same", "a quarter", "half as big"], 3, "Same area, double width, so half the height."),
] },
{ h: "Part of a class, and stem and leaf", b: [
P("We don't know where the values are inside a class, so we assume they're **evenly spread**. Then half the class contains half the frequency. Use \"estimate\" in your answer, because it is one."),
X("Exam", "Times are grouped as \\(0 \\leq t < 10\\) (12 people), \\(10 \\leq t < 16\\) (30 people) and \\(16 \\leq t < 30\\) (21 people). Estimate how many people took between 8 and 20 minutes.", ["8 to 10: 2 out of 10 minutes of the first class, \\(\\frac{2}{10} \\times 12 = 2.4\\).", "10 to 16: all 30.", "16 to 20: 4 out of 14 minutes, \\(\\frac{4}{14} \\times 21 = 6\\).", "Total: 38.4, so about 38 people."], "About 38"),
P("A **stem and leaf** diagram keeps every value and shows the shape at the same time. It needs a key, such as \"3 | 4 means 34\", and the leaves must be in order. A back-to-back one puts two groups on either side of the same stem, which makes them easy to compare."),
X("A*", "A histogram has three bars. The first covers \\(0 \\leq x < 5\\) and has area 15 cm². The second covers \\(5 \\leq x < 20\\) and is 4 cm high. The third covers \\(20 \\leq x < 30\\). Each unit of \\(x\\) is drawn as 0.4 cm. There are 165 items altogether, and the first class has 25 items. Find the number of items in the third class.", ["Scale from the first bar: 15 cm² for 25 items, so each item takes 0.6 cm².", "Second bar: width \\(15 \\times 0.4 = 6\\) cm, area \\(6 \\times 4 = 24\\) cm², so \\(24 \\div 0.6 = 40\\) items.", "Third: \\(165 - 25 - 40 = 100\\) items."], "100"),
N("In a stem and leaf diagram with key 2 | 7 = 2.7, what value does 5 | 3 represent?", 5.3, "\\(5.3\\)", "The key says the stem is the whole number and the leaf the first decimal place. Always read the key first."),
] } ],
sum: ["Histogram: area shows frequency, so height is frequency ÷ class width.", "Check the class boundaries, especially for rounded data.", "Bar sizes: one scale for widths, another for densities. Or use area per item.", "Part of a class: take the same fraction of its frequency, assuming an even spread.", "Stem and leaf: needs a key and ordered leaves."] },

"ma-s1-data.1": { mins: 25,
goal: "find medians and quartiles for lists and for grouped data, test for outliers, and draw a correct box plot.",
know: ["The median is the middle value of an ordered list.", "Cumulative frequency is a running total."],
parts: [
{ h: "Splitting data into quarters", b: [
P("Line everyone up in order. The **median** (\\(Q_2\\)) is the person in the middle. The **lower quartile** (\\(Q_1\\)) is a quarter of the way along, and the **upper quartile** (\\(Q_3\\)) three quarters. The gap between \\(Q_1\\) and \\(Q_3\\), the **interquartile range**, contains the middle half, so it measures spread without being fooled by one extreme value."),
K("Quartiles for a list of n values (the S1 rule)", ["\\(Q_1\\): work out \\(\\frac{n}{4}\\). \\(Q_3\\): work out \\(\\frac{3n}{4}\\). \\(Q_2\\): work out \\(\\frac{n}{2}\\).", "Not a whole number: round **up** and take that value.", "A whole number: take halfway between that value and the next."]),
X("Foundation", "Find \\(Q_1\\), \\(Q_2\\) and \\(Q_3\\) for: 4, 7, 9, 11, 12, 15, 18, 20, 23, 31.", ["\\(n = 10\\). \\(\\frac{10}{4} = 2.5\\): round up, the 3rd value: \\(Q_1 = 9\\).", "\\(\\frac{10}{2} = 5\\), whole: halfway between the 5th and 6th: \\(Q_2 = \\frac{12 + 15}{2} = 13.5\\).", "\\(\\frac{30}{4} = 7.5\\): round up, the 8th value: \\(Q_3 = 20\\)."], "9, 13.5, 20"),
N("A list has 24 values in order. The 18th value is 41 and the 19th is 45. Find \\(Q_3\\).", 43, "\\(43\\)", "\\(\\frac{3 \\times 24}{4} = 18\\), a whole number, so go halfway between the 18th and 19th: 43."),
] },
{ h: "Grouped data: interpolation", b: [
P("With grouped data the exact values are gone. So again assume they're evenly spread in each class and work out **how far into the class** you need to go."),
K("Interpolation", ["Position: \\(\\frac{n}{2}\\) for the median, \\(\\frac{n}{4}\\) for \\(Q_1\\), \\(\\frac{3n}{4}\\) for \\(Q_3\\). Don't round for grouped data.", "Value \\(=\\) lower boundary \\(+ \\dfrac{\\text{position} - \\text{total before the class}}{\\text{class frequency}} \\times \\text{class width}\\)"]),
X("Exam", "Weights of 80 parcels: \\(0 \\leq w < 2\\) (14), \\(2 \\leq w < 5\\) (30), \\(5 \\leq w < 10\\) (25), \\(10 \\leq w < 20\\) (11). Estimate the median and the upper quartile.", ["Running totals: 14, 44, 69, 80.", "Median: the 40th, in the class 2 to 5. \\(40 - 14 = 26\\) into a class of 30.", "\\(Q_2 = 2 + \\frac{26}{30} \\times 3 = 4.6\\).", "\\(Q_3\\): the 60th, in the class 5 to 10. \\(60 - 44 = 16\\) into a class of 25.", "\\(Q_3 = 5 + \\frac{16}{25} \\times 5 = 8.2\\)."], "\\(Q_2 = 4.6\\), \\(Q_3 = 8.2\\)"),
W("The median is the 40th value, so it is 40.", "40 is its **position**. The value is 4.6 kg.", "Check that your answer lies inside the class you found. 40 kg isn't even in the table."),
N("For the same 80 parcels, estimate \\(Q_1\\) (2 decimal places).", 2.6, "\\(2.60\\)", "The 20th: \\(20 - 14 = 6\\) into the class of 30. \\(2 + \\frac{6}{30} \\times 3 = 2.6\\).", 0.008),
] },
{ h: "Outliers and box plots", b: [
P("An **outlier** is a value so far from the rest that it needs a second look. It may be a mistake or a real surprise. The question gives a rule, usually \"more than \\(1.5 \\times\\) IQR beyond a quartile\"."),
V(420, 130, "Box plot with whiskers from 4 to 23, box from 9 to 20, median 13.5 and an outlier at 42", ln(20, 95, 410, 95, "ax") + [0, 10, 20, 30, 40].map((v) => ln(30 + v * 8.5, 92, 30 + v * 8.5, 98, "ax") + tx(30 + v * 8.5, 115, String(v), "m")).join("") + "<rect class=\"shade\" x=\"106.5\" y=\"25\" width=\"93.5\" height=\"40\"/>" + zig([[106.5, 25], [200, 25], [200, 65], [106.5, 65], [106.5, 25]], "c1") + ln(144.75, 25, 144.75, 65, "c2") + ln(64, 45, 106.5, 45, "c1") + ln(200, 45, 225.5, 45, "c1") + ln(64, 35, 64, 55, "c1") + ln(225.5, 35, 225.5, 55, "c1") + tx(387, 51, "×"), "Box from Q₁ to Q₃ with a line at the median. The whisker stops at the largest value that isn't an outlier; the outlier is a cross."),
X("Exam", "The list above has its last value changed: 4, 7, 9, 11, 12, 15, 18, 20, 23, 42. An outlier is more than \\(1.5 \\times (Q_3 - Q_1)\\) above \\(Q_3\\) or below \\(Q_1\\). Find any outliers and describe the box plot's whiskers.", ["\\(Q_1 = 9\\) and \\(Q_3 = 20\\) (not changed). IQR \\(= 11\\); \\(1.5 \\times 11 = 16.5\\).", "Upper limit: \\(20 + 16.5 = 36.5\\). Lower limit: \\(9 - 16.5 = -7.5\\).", "\\(42 > 36.5\\), so 42 is an outlier. Nothing is below \\(-7.5\\).", "Whiskers from 4 up to 23 (the largest value that is not an outlier), with a cross at 42. Ending the whisker at the limit, 36.5, is also accepted."], "42 is an outlier; whiskers 4 to 23"),
W("Draw the whisker all the way to 42 and put a cross on it.", "Stop the whisker before the outlier.", "The whisker shows the range of the ordinary values. Joining it to the outlier defeats the purpose."),
C("The largest value in a data set is changed from 23 to 42. Which of these does **not** change?", ["The range", "The mean", "The median", "The standard deviation"], 2, "The median only depends on the middle positions. The others all use the size of every value or the extremes."),
X("A*", "A data set has \\(Q_1 = 30\\), \\(Q_2 = 34\\) and \\(Q_3 = a\\). An outlier is more than \\(1.5 \\times\\) IQR from the nearer quartile. The value 70 is **just** not an outlier (it is exactly at the limit). Find \\(a\\).", ["Upper limit: \\(a + 1.5(a - 30) = 70\\).", "\\(2.5a - 45 = 70\\), so \\(2.5a = 115\\) and \\(a = 46\\).", "Check: IQR 16, \\(46 + 24 = 70\\). Correct."], "\\(a = 46\\)"),
] } ],
sum: ["List: \\(\\frac{n}{4}\\), \\(\\frac{n}{2}\\), \\(\\frac{3n}{4}\\). Round up if not whole; average with the next if whole.", "Grouped: lower boundary + (how far in ÷ class frequency) × width, with no rounding of the position.", "Check the value is inside the class.", "Outliers: use the rule given, and show both limits.", "Box plot: whiskers stop at the last ordinary values; outliers are crosses."] },

"ma-s1-data.2": { mins: 25,
goal: "find means, variances and standard deviations from data or totals, explain what they measure, and undo coding.",
know: ["\\(\\sum x\\) means add up all the values.", "Mean = total ÷ how many.", "Mid-points of classes."],
parts: [
{ h: "Measuring spread", b: [
P("10, 10, 10 and 0, 10, 20 have the same mean. What's different is the spread. To measure it, look at how far each value is from the mean. Those distances add to zero, because the ones above cancel the ones below, so we **square** them first, then average. That's the **variance**. Square-root it to get back to the original units: the **standard deviation**, roughly the typical distance from the mean."),
P("Averaging the squared distances is slow by hand. A bit of algebra turns it into something quicker: **the mean of the squares minus the square of the mean**."),
K("Mean and variance", ["\\(\\bar{x} = \\dfrac{\\sum x}{n}\\)", "\\(\\sigma^2 = \\dfrac{\\sum x^2}{n} - \\bar{x}^2\\), and \\(\\sigma = \\sqrt{\\sigma^2}\\)", "\\(S_{xx} = \\sum x^2 - \\dfrac{(\\sum x)^2}{n}\\), so \\(\\sigma^2 = \\dfrac{S_{xx}}{n}\\)"]),
X("Foundation", "For 2, 5, 6, 11, find the mean and the standard deviation.", ["\\(\\sum x = 24\\), so \\(\\bar{x} = 6\\).", "\\(\\sum x^2 = 4 + 25 + 36 + 121 = 186\\).", "\\(\\sigma^2 = \\frac{186}{4} - 36 = 46.5 - 36 = 10.5\\).", "\\(\\sigma = 3.24\\). Sense check: the values are 4, 1, 0 and 5 from the mean, so about 3 is believable."], "6 and 3.24"),
W("\\(\\sum x^2\\) is the same as \\((\\sum x)^2\\).", "Square then add: 186. Add then square: \\(24^2 = 576\\).", "A **negative** variance always means this mix-up, or a mean rounded too early. Spread can't be negative."),
N("For 12 values, \\(\\sum x = 84\\) and \\(\\sum x^2 = 780\\). Find the variance.", 16, "\\(16\\)", "\\(\\bar{x} = 7\\), and \\(\\frac{780}{12} - 49 = 65 - 49 = 16\\)."),
] },
{ h: "Frequency tables and grouped data", b: [
P("If a value \\(x\\) occurs \\(f\\) times, it counts \\(f\\) times: use \\(\\sum fx\\) and \\(\\sum fx^2\\). For grouped data, pretend everyone in the class is at its **mid-point**. That's why such answers are estimates."),
X("Exam", "Estimate the mean and standard deviation: \\(0 \\leq x < 10\\) (frequency 6), \\(10 \\leq x < 20\\) (10), \\(20 \\leq x < 40\\) (4).", ["Mid-points: 5, 15, 30.", "\\(\\sum f = 20\\); \\(\\sum fx = 30 + 150 + 120 = 300\\); \\(\\bar{x} = 15\\).", "\\(\\sum fx^2 = 6 \\times 25 + 10 \\times 225 + 4 \\times 900 = 150 + 2250 + 3600 = 6000\\).", "\\(\\sigma^2 = \\frac{6000}{20} - 15^2 = 300 - 225 = 75\\), so \\(\\sigma = 8.66\\)."], "15 and 8.66"),
W("\\(\\sum fx^2 = \\sum (fx)^2\\)", "Square the \\(x\\), then multiply by \\(f\\): \\(6 \\times 5^2\\).", "Only the value is squared. The frequency just says how many times it occurs."),
C("A new value, equal to the mean, is added to a data set. What happens to the standard deviation?", ["It stays the same", "It gets smaller", "It gets larger", "It becomes 0"], 1, "The new value has distance 0 from the mean, so the average squared distance goes down. The mean itself doesn't change."),
] },
{ h: "Coding", b: [
P("Awkward numbers such as 1020, 1035, 1050 are easier as 2, 5, 8: subtract 1010, divide by 5. That's **coding**, \\(y = \\dfrac{x - 1010}{5}\\)."),
P("What does it do to the average and the spread? Subtracting slides everything along: the mean slides too, but the gaps between values don't change, so the spread doesn't. Dividing by 5 shrinks everything, including the gaps, by 5."),
K("Coding y = (x − a)/b", ["\\(\\bar{y} = \\dfrac{\\bar{x} - a}{b}\\), so \\(\\bar{x} = a + b\\bar{y}\\)", "\\(\\sigma_y = \\dfrac{\\sigma_x}{b}\\), so \\(\\sigma_x = b\\sigma_y\\)", "Variance: multiply by \\(b^2\\)."]),
X("Exam", "Temperatures \\(x\\) are coded by \\(y = \\dfrac{x - 200}{4}\\). For 25 readings, \\(\\sum y = 75\\) and \\(\\sum y^2 = 325\\). Find the mean and standard deviation of \\(x\\).", ["\\(\\bar{y} = 3\\). \\(\\sigma_y^2 = \\frac{325}{25} - 9 = 4\\), so \\(\\sigma_y = 2\\).", "Undo the coding for the mean: \\(\\bar{x} = 200 + 4 \\times 3 = 212\\).", "For the spread, only the multiplication matters: \\(\\sigma_x = 4 \\times 2 = 8\\)."], "212 and 8"),
W("\\(\\sigma_x = 200 + 4 \\times 2 = 208\\)", "\\(\\sigma_x = 4 \\times 2 = 8\\)", "Adding 200 to every temperature doesn't spread them out."),
X("A*", "A class of 15 has mean mark 62 and standard deviation 8. Another class of 10 has mean 52 and standard deviation 6. Find the mean and standard deviation of all 25 marks.", ["You can't average the two standard deviations. Go back to totals.", "Class 1: \\(\\sum x = 930\\). \\(\\sum x^2 = 15(8^2 + 62^2) = 15 \\times 3908 = 58\\,620\\).", "Class 2: \\(\\sum x = 520\\). \\(\\sum x^2 = 10(6^2 + 52^2) = 10 \\times 2740 = 27\\,400\\).", "Together: \\(\\bar{x} = \\frac{1450}{25} = 58\\).", "\\(\\sigma^2 = \\frac{86\\,020}{25} - 58^2 = 3440.8 - 3364 = 76.8\\), so \\(\\sigma = 8.76\\).", "This is larger than either class's, because the two classes have different means."], "58 and 8.76"),
N("\\(y = 2x + 7\\) and \\(\\sigma_x = 5\\). Find the **variance** of \\(y\\).", 100, "\\(100\\)", "\\(\\sigma_y = 2 \\times 5 = 10\\), and the variance is \\(10^2 = 100\\)."),
] } ],
sum: ["Variance = mean of the squares − square of the mean. Standard deviation is its square root.", "Square first, then add. A negative variance means an error.", "Grouped data: use mid-points, and say \"estimate\".", "Coding: adding shifts only the mean; multiplying changes both.", "To combine groups, go back to \\(\\sum x\\) and \\(\\sum x^2\\)."] },

"ma-s1-data.3": { mins: 20,
goal: "describe the skew of a data set with evidence, choose suitable averages and measures of spread, and compare two data sets in context.",
know: ["Quartiles, IQR and box plots.", "Mean and standard deviation."],
parts: [
{ h: "Which way does it lean?", b: [
P("Salaries in a company: most people earn similar amounts, and a few earn a great deal. The graph has a long **tail** on the right. We call that **positive skew**, named after where the tail is. In a very easy test, most marks are high with a few low ones: the tail is on the left, **negative skew**."),
G("A curve with a long tail on the right", "Positive skew: the tail stretches to the right. The few large values pull the mean to the right of the median.", { x: [0, 10], y: [0, 1.15], h: 200, noax: 1, c: [[x => 1.35 * x * x * Math.exp(-x), "c1"]], l: [[0, 0, 10, 0, "ax"], [2.67, 0, 2.67, 0.67, "c2"], [3, 0, 3, 0.6, "c3"]], t: [[1.55, 0.83, "median", "a2"], [4.2, 0.72, "mean"]], tx: [] }),
W("The peak is on the left, so it's negatively skewed.", "Skew is named after the **tail**. Tail on the right: positive.", "The tail is where the unusual values are, and it's what pulls the mean."),
K("Evidence for skew", ["Positive: \\(Q_3 - Q_2 > Q_2 - Q_1\\), and mean > median.", "Negative: \\(Q_3 - Q_2 < Q_2 - Q_1\\), and mean < median.", "Symmetrical: about equal."]),
P("Why mean > median for a right tail? The few large values drag the mean up, while the median only cares about position."),
C("\\(Q_1 = 20\\), \\(Q_2 = 32\\), \\(Q_3 = 37\\). What is the skew?", ["Positive, because 37 is the largest", "None", "You can't tell", "Negative, because \\(5 < 12\\)"], 3, "\\(Q_3 - Q_2 = 5\\) and \\(Q_2 - Q_1 = 12\\). The lower part is more spread out, so the tail is on the left."),
] },
{ h: "Measures of skewness", b: [
P("A question may give a formula. Put the numbers in and read the **sign**: positive means positive skew, negative means negative skew, and near 0 means roughly symmetrical. You don't need to remember the formulas."),
X("Foundation", "Evaluate \\(\\dfrac{3(\\text{mean} - \\text{median})}{\\text{standard deviation}}\\) for mean 41.2, median 43 and standard deviation 7.5, and interpret it.", ["\\(\\dfrac{3(41.2 - 43)}{7.5} = \\dfrac{-5.4}{7.5} = -0.72\\).", "Negative, so the data have negative skew: the tail is at the lower end."], "\\(-0.72\\), negative skew"),
N("Evaluate \\(\\dfrac{Q_3 - 2Q_2 + Q_1}{Q_3 - Q_1}\\) for \\(Q_1 = 14\\), \\(Q_2 = 17\\), \\(Q_3 = 24\\).", 0.4, "\\(0.4\\)", "\\(\\dfrac{24 - 34 + 14}{10} = 0.4\\), positive skew."),
] },
{ h: "Choosing, and comparing", b: [
T(["Data", "Use", "Why"], ["Roughly symmetrical, no outliers", "Mean and standard deviation", "They use every value"], ["Skewed or with outliers", "Median and IQR", "Extreme values hardly affect them"]),
P("To compare two data sets, make **two** comparisons and put each in words that fit the situation: one about a typical value, one about spread. A smaller spread means \"more consistent\"."),
X("Exam", "Two bus routes have these delays in minutes. Route A: median 4, IQR 9. Route B: median 6, IQR 3. Compare them.", ["Location: A's median is lower (4 against 6), so on average buses on route A are **less delayed**.", "Spread: B's IQR is smaller (3 against 9), so delays on route B are **more consistent**.", "Note the numbers, the comparison and the context in each sentence."], "A less delayed on average; B more consistent"),
W("A has a median of 4 and B has a median of 6.", "\"A's median is lower, so its buses are usually less delayed.\"", "Listing the numbers isn't a comparison. You need a comparing word, and what it means for the buses."),
X("A*", "House prices in a town have mean £310 000, median £245 000 and standard deviation £120 000. (a) Describe the skew, with evidence. (b) A new mansion worth £6 000 000 is added to the 99 houses in the sample. Without calculating the new values, say how the mean, median and standard deviation change. (c) Which average should an estate agent quote as typical, and why?", ["(a) Mean > median, so the skew is positive: a few expensive houses pull the mean up.", "(b) The mean increases a lot (by more than £50 000) and the standard deviation increases a lot. The median hardly changes, because it just moves half a place along.", "(c) The median. The prices are skewed and have an extreme value, and the median isn't affected by it."], "(a) positive (b) mean and s.d. rise, median hardly changes (c) the median"),
C("Which pair is best for data with one very large outlier?", ["Mean and standard deviation", "Median and IQR", "Mean and range", "Median and range"], 1, "Neither depends on how large the largest value is. The range depends entirely on the outlier."),
] } ],
sum: ["Skew is named after the tail: tail on the right is positive.", "Evidence: compare \\(Q_3 - Q_2\\) with \\(Q_2 - Q_1\\), or the mean with the median. Quote the numbers.", "Skewed data or outliers: median and IQR. Symmetrical: mean and standard deviation.", "Comparing: one sentence on average and one on spread, both in context.", "A given skewness formula: work it out and read its sign."] },

"ma-s1-prob.0": { mins: 20,
goal: "turn words into set notation, fill Venn diagrams in the right order, and use the addition rule with understanding.",
know: ["Probabilities are between 0 and 1 and add to 1.", "Solving simple equations."],
parts: [
{ h: "The language of events", b: [
P("A Venn diagram is a map of everything that could happen. Each circle is an event. The notation just names regions of the map."),
V(380, 210, "Venn diagram of two overlapping events A and B with the four regions labelled", "<rect class=\"ax\" x=\"20\" y=\"15\" width=\"340\" height=\"180\"/><circle class=\"shade\" cx=\"150\" cy=\"105\" r=\"70\"/><circle class=\"shade2\" cx=\"230\" cy=\"105\" r=\"70\"/><circle class=\"c1\" cx=\"150\" cy=\"105\" r=\"70\"/><circle class=\"c2\" cx=\"230\" cy=\"105\" r=\"70\"/>" + tx(98, 40, "A") + tx(282, 40, "B") + tx(116, 109, "A only", "m") + tx(190, 109, "both", "m") + tx(264, 109, "B only", "m") + tx(325, 184, "neither", "m"), "Four regions: A only, both, B only and neither. Their probabilities add to 1."),
T(["Notation", "Words", "Region"], ["\\(A \\cap B\\)", "\\(A\\) **and** \\(B\\)", "The overlap"], ["\\(A \\cup B\\)", "\\(A\\) **or** \\(B\\) **or both**", "Everything inside either circle"], ["\\(A'\\)", "**not** \\(A\\)", "Everything outside \\(A\\)"], ["\\(A \\cap B'\\)", "\\(A\\) but not \\(B\\)", "\"\\(A\\) only\""], ["\\(A' \\cap B'\\)", "neither", "Outside both circles"]),
C("In words, what is \\(A' \\cap B\\)?", ["\\(B\\) but not \\(A\\)", "Neither \\(A\\) nor \\(B\\)", "\\(A\\) but not \\(B\\)", "Everything except both"], 0, "Outside \\(A\\) **and** inside \\(B\\): the part of \\(B\\) that doesn't overlap \\(A\\)."),
] },
{ h: "The addition rule", b: [
P("\\(P(A) + P(B)\\) counts the overlap **twice**, once in each circle. Take it off once to put that right."),
K("Addition rule", ["\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\)", "\\(P(A') = 1 - P(A)\\), and \\(P(A \\cap B') = P(A) - P(A \\cap B)\\)"]),
X("Foundation", "\\(P(A) = 0.6\\), \\(P(B) = 0.35\\) and \\(P(A \\cup B) = 0.75\\). Find \\(P(A \\cap B)\\), \\(P(A \\cap B')\\) and \\(P(A' \\cap B')\\).", ["\\(0.75 = 0.6 + 0.35 - P(A \\cap B)\\), so \\(P(A \\cap B) = 0.2\\).", "\\(A\\) only: \\(0.6 - 0.2 = 0.4\\).", "Neither: \\(1 - 0.75 = 0.25\\).", "Check the four regions: \\(0.4 + 0.2 + 0.15 + 0.25 = 1\\). Correct."], "0.2, 0.4, 0.25"),
W("\\(P(A) = 0.6\\), so write 0.6 in the \"A only\" region.", "0.6 is the **whole** circle. \\(A\\) only is \\(0.6 - 0.2 = 0.4\\).", "The whole circle includes the overlap. Writing 0.6 beside 0.2 would make \\(P(A) = 0.8\\)."),
N("\\(P(C) = 0.5\\), \\(P(D) = 0.3\\) and the probability of neither is 0.3. Find \\(P(C \\cap D)\\).", 0.1, "\\(0.1\\)", "\\(P(C \\cup D) = 1 - 0.3 = 0.7\\), so \\(0.7 = 0.8 - P(C \\cap D)\\).", 0.001),
] },
{ h: "Three events: start in the middle", b: [
P("With three circles there are eight regions. The trick is the order: fill the **centre** first (all three), then each pair's region (subtract the centre), then each \"only\" region (subtract everything already inside that circle), then the outside."),
W("12 people like tea and coffee, so write 12 in the region for tea and coffee but not juice.", "If 5 of them like all three, that region gets \\(12 - 5 = 7\\).", "\"Like tea and coffee\" includes those who also like juice. \"Like **only** tea and coffee\" would not."),
X("Exam", "Of 80 students, 40 play football (\\(F\\)), 30 tennis (\\(T\\)) and 25 swim (\\(S\\)). 14 play football and tennis, 10 play football and swim, 8 play tennis and swim, and 5 do all three. Find how many do none, and the probability that a random student does exactly one.", ["Centre: 5.", "Pairs only: \\(F\\) and \\(T\\): \\(14 - 5 = 9\\). \\(F\\) and \\(S\\): \\(10 - 5 = 5\\). \\(T\\) and \\(S\\): \\(8 - 5 = 3\\).", "\\(F\\) only: \\(40 - 9 - 5 - 5 = 21\\). \\(T\\) only: \\(30 - 9 - 3 - 5 = 13\\). \\(S\\) only: \\(25 - 5 - 3 - 5 = 12\\).", "Total inside: \\(5 + 9 + 5 + 3 + 21 + 13 + 12 = 68\\), so 12 do none.", "Exactly one: \\(\\dfrac{21 + 13 + 12}{80} = \\dfrac{46}{80} = 0.575\\)."], "12; 0.575"),
X("A*", "Events \\(A\\), \\(B\\) and \\(C\\) satisfy \\(P(A) = 0.4\\), \\(P(B) = 0.5\\), \\(P(A \\cap B) = 0.15\\) and \\(P(A \\cap C) = 0\\). \\(P(C) = 0.2\\) and \\(P(A \\cup B \\cup C) = 0.85\\). Find \\(P(B \\cap C)\\) and \\(P(B \\cap A' \\cap C')\\).", ["\\(P(A \\cap C) = 0\\) means the circles \\(A\\) and \\(C\\) don't overlap, so \\(C\\) can only overlap \\(B\\).", "\\(P(A \\cup B) = 0.4 + 0.5 - 0.15 = 0.75\\).", "\\(C\\) adds \\(0.85 - 0.75 = 0.1\\): this is \\(C\\) only.", "So \\(P(B \\cap C) = 0.2 - 0.1 = 0.1\\).", "\\(B\\) only: \\(0.5 - 0.15 - 0.1 = 0.25\\)."], "0.1 and 0.25"),
N("In the football, tennis and swimming example, how many students do **exactly two** of the activities?", 17, "\\(17\\)", "\\(9 + 5 + 3 = 17\\). The 5 in the centre do all three, so they don't count."),
] } ],
sum: ["\\(\\cap\\) is \"and\", \\(\\cup\\) is \"or (or both)\", \\('\\) is \"not\".", "\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\), because the overlap is counted twice.", "A circle's total includes its overlaps.", "Fill from the centre outwards, and check that everything adds to the total.", "Watch for \"only\" and \"exactly\"."] },

"ma-s1-prob.1": { mins: 25,
goal: "draw tree diagrams for events in stages, including without replacement, and find conditional probabilities, including \"backwards\" ones.",
know: ["Multiplying and adding fractions and decimals.", "Venn diagram notation."],
parts: [
{ h: "Multiply along, add between", b: [
P("Imagine 100 days. It rains on 30 of them. On 20% of **those**, the train is late: \\(0.2 \\times 30 = 6\\) days. So rain **and** late happens on 6 days in 100, and \\(0.3 \\times 0.2 = 0.06\\). That's why you multiply along branches: each branch takes a fraction of what reached it."),
P("Different paths can't happen on the same day, so to combine them (\"or\") you add."),
K("Tree diagrams", ["Along a path: multiply. Between paths: add.", "The branches from each point add to 1.", "The second set of branches are **conditional** probabilities: they depend on what happened first."]),
X("Foundation", "It rains on a day with probability 0.3. If it rains a train is late with probability 0.2; if not, 0.1. Find the probability that the train is late.", ["Rain and late: \\(0.3 \\times 0.2 = 0.06\\).", "No rain and late: \\(0.7 \\times 0.1 = 0.07\\).", "Late: \\(0.06 + 0.07 = 0.13\\)."], "0.13"),
X("Exam", "A box has 7 milk and 5 dark chocolates. Two are eaten at random. Find the probability that they are (a) both milk (b) one of each.", ["They're eaten, so the second choice is from 11, not 12.", "(a) \\(\\frac{7}{12} \\times \\frac{6}{11} = \\frac{42}{132} = \\frac{7}{22}\\).", "(b) Milk then dark, **or** dark then milk: \\(\\frac{7}{12} \\times \\frac{5}{11} + \\frac{5}{12} \\times \\frac{7}{11} = \\frac{70}{132} = \\frac{35}{66}\\)."], "\\(\\frac{7}{22}\\); \\(\\frac{35}{66}\\)"),
W("One of each: \\(\\frac{7}{12} \\times \\frac{5}{11}\\).", "Double it: there are two orders.", "Milk-dark and dark-milk are different paths through the tree, and both count."),
N("A bag has 4 red and 6 blue beads. Two are taken without replacement. Find the probability that **at least one** is red, as a decimal to 3 significant figures or a fraction.", 0.66667, "\\(\\frac{2}{3}\\)", "\\(1 - P(\\text{none}) = 1 - \\frac{6}{10} \\times \\frac{5}{9} = 1 - \\frac{1}{3} = \\frac{2}{3}\\). One subtraction instead of three paths.", 0.004),
] },
{ h: "Conditional probability: a smaller world", b: [
P("\\(P(A \\mid B)\\) means the probability of \\(A\\) **given that** \\(B\\) has happened. Once you know \\(B\\) has happened, everything outside \\(B\\) is irrelevant. \\(B\\) becomes your whole world, and you ask what fraction of it is also \\(A\\)."),
K("Conditional probability", ["\\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\)", "Rearranged: \\(P(A \\cap B) = P(A \\mid B) \\times P(B)\\). That's \"multiply along the branch\"."]),
X("Foundation", "\\(P(A) = 0.5\\), \\(P(B) = 0.4\\), \\(P(A \\cap B) = 0.1\\). Find \\(P(A \\mid B)\\) and \\(P(B \\mid A')\\).", ["\\(P(A \\mid B) = \\dfrac{0.1}{0.4} = 0.25\\).", "\\(P(B \\cap A') = 0.4 - 0.1 = 0.3\\) and \\(P(A') = 0.5\\).", "\\(P(B \\mid A') = \\dfrac{0.3}{0.5} = 0.6\\)."], "0.25 and 0.6"),
W("\\(P(A \\mid B) = P(B \\mid A)\\)", "They have different denominators.", "Nearly everyone who wins the lottery bought a ticket; almost nobody who buys a ticket wins the lottery. Ask \"**out of** which group?\""),
C("60% of a club are adults. 15% of the club are adults who play chess. What is the probability that a randomly chosen **adult** plays chess?", ["0.15", "0.25", "0.09", "0.75"], 1, "\"A randomly chosen adult\" makes adults the whole world: \\(\\frac{0.15}{0.6} = 0.25\\)."),
] },
{ h: "Going backwards through a tree", b: [
P("The tree gives \"late, given rain\". The hard question asks the reverse: \"the train was late. What's the probability that it rained?\" Use the formula: the path you want, over **all** the paths where the train was late."),
X("Exam", "For the train above (rain 0.3; late 0.2 if rain, 0.1 if not), the train is late. Find the probability that it was raining.", ["\\(P(\\text{rain} \\mid \\text{late}) = \\dfrac{P(\\text{rain and late})}{P(\\text{late})}\\)", "\\(= \\dfrac{0.06}{0.13} = \\dfrac{6}{13} = 0.462\\).", "In terms of 100 days: 13 late days, 6 of them rainy."], "\\(\\frac{6}{13} = 0.462\\)"),
X("A*", "A disease affects 2% of a population. A test is positive for 95% of people who have it, and for 6% of people who don't. (a) Find the probability that a person who tests positive has the disease. (b) Explain why this is so low.", ["Positive and ill: \\(0.02 \\times 0.95 = 0.019\\).", "Positive and well: \\(0.98 \\times 0.06 = 0.0588\\).", "Positive: \\(0.0778\\).", "(a) \\(\\dfrac{0.019}{0.0778} = 0.244\\).", "(b) Very few people have the disease, so even a small error rate among the huge healthy group gives more false positives (5.88%) than there are true positives (1.9%)."], "0.244: most positives come from the large healthy group"),
N("Machine \\(X\\) makes 70% of items and 4% of its items are faulty. Machine \\(Y\\) makes the rest, and 8% of its items are faulty. An item is faulty. Find the probability that it came from \\(Y\\) (3 significant figures).", 0.4615, "\\(0.462\\)", "\\(X\\): \\(0.7 \\times 0.04 = 0.028\\). \\(Y\\): \\(0.3 \\times 0.08 = 0.024\\). \\(\\frac{0.024}{0.052} = 0.462\\).", 0.002),
] } ],
sum: ["Multiply along the branches, add between paths.", "Without replacement: the second denominator is one less.", "\"One of each\" has two orders. \"At least one\" is \\(1 - P(\\text{none})\\).", "\\(P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}\\): \\(B\\) becomes the whole world.", "Backwards questions: the path you want ÷ all the paths that fit what you know."] },

"ma-s1-prob.2": { mins: 20,
goal: "tell independent and mutually exclusive events apart, test for independence with numbers, and use both ideas to find unknown probabilities.",
know: ["The addition rule.", "\\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\)."],
parts: [
{ h: "Two ideas that sound alike", b: [
P("**Mutually exclusive** means they can't both happen. Rolling one die, you can't get a 2 and a 5. The circles don't touch."),
P("**Independent** means one happening tells you nothing about the other. A coin and a die: knowing it's heads doesn't change the chance of a 5."),
K("What each one lets you write", ["Mutually exclusive: \\(P(A \\cap B) = 0\\), so \\(P(A \\cup B) = P(A) + P(B)\\).", "Independent: \\(P(A \\cap B) = P(A) \\times P(B)\\), which is the same as \\(P(A \\mid B) = P(A)\\)."]),
W("Mutually exclusive events are independent, because they have nothing to do with each other.", "They have **everything** to do with each other: if one happens, the other is impossible.", "If you roll a 2, the chance of a 5 drops from \\(\\frac{1}{6}\\) to 0. That's as dependent as you can get."),
C("\\(P(A) = 0.3\\), \\(P(B) = 0.5\\) and the events are mutually exclusive. What is \\(P(A \\cup B)\\)?", ["\\(0.15\\)", "\\(0.65\\)", "\\(0.8\\)", "\\(0\\)"], 2, "No overlap, so just add. 0.65 would be right if they were independent: \\(0.8 - 0.15\\)."),
] },
{ h: "Testing for independence", b: [
P("\"Determine whether \\(A\\) and \\(B\\) are independent\" means: work out **both sides** of \\(P(A \\cap B) = P(A)P(B)\\) separately, compare, and conclude. Your feelings about the events don't matter; only the numbers do."),
X("Foundation", "\\(P(A) = 0.4\\), \\(P(B) = 0.35\\), \\(P(A \\cup B) = 0.61\\). Are \\(A\\) and \\(B\\) independent?", ["\\(P(A \\cap B) = 0.4 + 0.35 - 0.61 = 0.14\\).", "\\(P(A) \\times P(B) = 0.4 \\times 0.35 = 0.14\\).", "They are equal, so \\(A\\) and \\(B\\) are independent."], "Yes: both are 0.14"),
W("\\(P(A \\cap B) = 0.4 \\times 0.35 = 0.14\\), so they're independent.", "Find \\(P(A \\cap B)\\) from the **other** information first, then compare.", "Using the multiplication rule assumes independence. You can't test something by assuming it."),
X("Exam", "In a group of 200 people, 80 wear glasses, 90 are men, and 30 are men who wear glasses. One is chosen at random. Test whether \"man\" and \"wears glasses\" are independent.", ["\\(P(M \\cap G) = \\frac{30}{200} = 0.15\\).", "\\(P(M) \\times P(G) = \\frac{90}{200} \\times \\frac{80}{200} = 0.45 \\times 0.4 = 0.18\\).", "\\(0.15 \ eq 0.18\\), so they are **not** independent.", "The conditional version works too: \\(P(G \\mid M) = \\frac{30}{90} = 0.333\\), but \\(P(G) = 0.4\\)."], "Not independent"),
N("\\(A\\) and \\(B\\) are independent, with \\(P(A) = 0.6\\) and \\(P(B) = 0.5\\). Find \\(P(A \\cup B)\\).", 0.8, "\\(0.8\\)", "\\(P(A \\cap B) = 0.3\\), so \\(0.6 + 0.5 - 0.3 = 0.8\\).", 0.001),
] },
{ h: "Using them to find unknowns", b: [
P("When a probability is unknown, the words \"independent\" or \"mutually exclusive\" give you the equation you need. If \\(A\\) and \\(B\\) are independent, so are \\(A\\) and \\(B'\\), and \\(A'\\) and \\(B'\\)."),
X("Exam", "\\(P(A) = 0.3\\) and \\(P(A \\cup B) = 0.72\\). Find \\(P(B)\\) if \\(A\\) and \\(B\\) are (a) mutually exclusive (b) independent.", ["Let \\(P(B) = x\\).", "(a) \\(0.72 = 0.3 + x\\), so \\(x = 0.42\\).", "(b) \\(0.72 = 0.3 + x - 0.3x\\), so \\(0.42 = 0.7x\\) and \\(x = 0.6\\)."], "(a) 0.42 (b) 0.6"),
X("A*", "\\(A\\) and \\(B\\) are independent. \\(P(A \\cap B') = 0.12\\) and \\(P(A' \\cap B) = 0.42\\). Find the two possible pairs of values of \\(P(A)\\) and \\(P(B)\\).", ["Let \\(P(A) = a\\), \\(P(B) = b\\). Independence gives \\(a(1 - b) = 0.12\\) and \\((1 - a)b = 0.42\\).", "Expand: \\(a - ab = 0.12\\) and \\(b - ab = 0.42\\). Subtract: \\(b - a = 0.3\\), so \\(b = a + 0.3\\).", "Substitute: \\(a(1 - a - 0.3) = 0.12\\), so \\(0.7a - a^2 = 0.12\\) and \\(a^2 - 0.7a + 0.12 = 0\\).", "\\((a - 0.3)(a - 0.4) = 0\\): \\(a = 0.3, b = 0.6\\) or \\(a = 0.4, b = 0.7\\).", "Check both: \\(0.3 \\times 0.4 = 0.12\\), \\(0.7 \\times 0.6 = 0.42\\); and \\(0.4 \\times 0.3 = 0.12\\), \\(0.6 \\times 0.7 = 0.42\\). Both pairs work."], "\\(P(A) = 0.3, P(B) = 0.6\\) or \\(P(A) = 0.4, P(B) = 0.7\\)"),
C("\\(P(A) = 0.5\\), \\(P(B) = 0.4\\) and \\(P(B \\mid A) = 0.4\\). What can you say?", ["\\(A\\) and \\(B\\) are mutually exclusive", "\\(A\\) and \\(B\\) are independent", "\\(P(A \\cap B) = 0.9\\)", "Nothing without \\(P(A \\cup B)\\)"], 1, "Knowing \\(A\\) doesn't change the probability of \\(B\\): \\(P(B \\mid A) = P(B)\\). That is exactly what independence means."),
] } ],
sum: ["Mutually exclusive: can't both happen, \\(P(A \\cap B) = 0\\).", "Independent: one doesn't affect the other, \\(P(A \\cap B) = P(A)P(B)\\).", "They are different, and (unless one is impossible) can't both be true.", "To test: find \\(P(A \\cap B)\\) without assuming independence, compare it with \\(P(A)P(B)\\), and conclude.", "For unknowns, put \\(x\\) into the addition rule with the right form of \\(P(A \\cap B)\\)."] },

"ma-s1-cor.0": { mins: 20,
goal: "calculate the correlation coefficient from totals, explain what it measures, interpret it in context and know what coding does to it.",
know: ["\\(\\sum\\) notation.", "Scatter diagrams: each point is one pair \\((x, y)\\).", "\\(S_{xx}\\) from the variance lesson."],
parts: [
{ h: "Measuring togetherness", b: [
P("Do taller people have bigger feet? Plot height against shoe size and the points drift up to the right: **positive correlation**. We want a number for how closely they follow a line."),
P("Put a cross through the mean point, splitting the graph into four quarters. A point up-right of the centre has both differences \\((x - \\bar{x})\\) and \\((y - \\bar{y})\\) positive, so their product is positive. Down-left: both negative, so the product is positive again. In the other two quarters it is negative. Add all the products: a big positive total means the points lie mostly along an uphill line. That total is \\(S_{xy}\\)."),
G("Scatter diagram with points rising from left to right, split into quarters through the mean point", "Most points are in the up-right and down-left quarters, so the products add to a large positive number.", { x: [0, 10], y: [0, 10], h: 240, l: [[5, 0, 5, 10], [0, 5, 10, 5]], p: [[1.5, 2], [2.4, 1.8], [3, 3.9], [3.8, 3.1], [4.5, 5.6], [5.6, 4.7], [6.2, 6.8], [7, 6.1], [7.9, 8.3], [8.6, 7.7]].map(([a, b]) => [a, b, "", 0, 0, "pt1"]), t: [[9.2, 9.3, "+"], [0.7, 0.7, "+"], [0.7, 9.3, "−"], [9.2, 0.7, "−"]] }),
P("But the size of \\(S_{xy}\\) depends on the units. Dividing by \\(\\sqrt{S_{xx}S_{yy}}\\) removes them and squeezes the answer between \\(-1\\) and 1."),
K("Product moment correlation coefficient", ["\\(S_{xy} = \\sum xy - \\dfrac{\\sum x\\sum y}{n}\\), \\(\\quad S_{xx} = \\sum x^2 - \\dfrac{(\\sum x)^2}{n}\\), and the same for \\(S_{yy}\\)", "\\(r = \\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}\\), with \\(-1 \\leq r \\leq 1\\)"]),
C("You calculate \\(r = 1.24\\). What should you do?", ["Write \"very strong positive correlation\"", "Round it to 1", "Write \"no correlation\"", "Look for a mistake, because \\(r\\) can't be more than 1"], 3, "Often it's a forgotten square root, or \\(S_{xx}\\) worked out without dividing by \\(n\\)."),
] },
{ h: "Calculating it", b: [
X("Exam", "For 10 pairs: \\(\\sum x = 60\\), \\(\\sum y = 150\\), \\(\\sum x^2 = 440\\), \\(\\sum y^2 = 2430\\), \\(\\sum xy = 1000\\). Find \\(r\\).", ["\\(S_{xx} = 440 - \\frac{60^2}{10} = 440 - 360 = 80\\)", "\\(S_{yy} = 2430 - \\frac{150^2}{10} = 2430 - 2250 = 180\\)", "\\(S_{xy} = 1000 - \\frac{60 \\times 150}{10} = 1000 - 900 = 100\\)", "\\(r = \\dfrac{100}{\\sqrt{80 \\times 180}} = \\dfrac{100}{120} = 0.833\\)"], "0.833"),
W("\\(S_{xy}\\) must be positive, like \\(S_{xx}\\).", "\\(S_{xx}\\) and \\(S_{yy}\\) are always positive, but \\(S_{xy}\\) can be negative.", "A negative \\(S_{xy}\\) simply means a downhill trend. Keep the sign: it gives \\(r\\) its sign."),
N("\\(S_{xx} = 25\\), \\(S_{yy} = 64\\) and \\(S_{xy} = -30\\). Find \\(r\\).", -0.75, "\\(-0.75\\)", "\\(\\dfrac{-30}{\\sqrt{1600}} = \\dfrac{-30}{40} = -0.75\\).", 0.003),
] },
{ h: "What it means, and what it doesn't", b: [
P("\"Strong positive correlation\" describes the number. To interpret it, say what it means for the **things being measured**: \"children who are older tend to run faster\"."),
W("Ice cream sales and drownings are strongly correlated, so ice cream causes drowning.", "Correlation doesn't show cause. Hot weather increases both.", "There may be a third variable behind both, or it may be coincidence."),
P("**Coding** slides or stretches the axes. The points keep the same pattern, so \\(r\\) is **unchanged** (as long as you multiply by positive numbers). \\(S_{xy}\\) and \\(S_{xx}\\) do change when you multiply."),
X("Exam", "For 12 cars, age \\(x\\) (years) and value \\(y\\) (£1000) give \\(r = -0.91\\). (a) Interpret \\(r\\) in context. (b) State \\(r\\) if values are given in pounds instead.", ["(a) There is a strong negative correlation: older cars tend to be worth less.", "(b) Still \\(-0.91\\). Multiplying every \\(y\\) by 1000 is a coding, and \\(r\\) isn't affected."], "(a) older cars tend to be worth less (b) \\(-0.91\\)"),
X("A*", "\\(x\\) and \\(y\\) are coded by \\(p = \\dfrac{x - 20}{5}\\) and \\(q = y - 100\\). For 8 pairs, \\(\\sum p = 16\\), \\(\\sum q = 24\\), \\(\\sum p^2 = 60\\), \\(\\sum q^2 = 200\\), \\(\\sum pq = 90\\). Find the correlation coefficient between \\(x\\) and \\(y\\), and \\(S_{xx}\\).", ["\\(S_{pp} = 60 - \\frac{256}{8} = 28\\); \\(S_{qq} = 200 - \\frac{576}{8} = 128\\); \\(S_{pq} = 90 - \\frac{16 \\times 24}{8} = 42\\).", "\\(r = \\dfrac{42}{\\sqrt{28 \\times 128}} = \\dfrac{42}{59.867} = 0.702\\). Coding doesn't change it, so this is also \\(r\\) for \\(x\\) and \\(y\\).", "\\(x = 5p + 20\\): distances from the mean are 5 times as big, so squared distances are 25 times as big. \\(S_{xx} = 25 \\times 28 = 700\\)."], "\\(r = 0.702\\), \\(S_{xx} = 700\\)"),
C("\\(r = 0.03\\) for a set of data. Which is the best conclusion?", ["There is no relationship between the variables", "\\(x\\) and \\(y\\) are almost equal", "There is little or no **linear** correlation", "The data are wrong"], 2, "\\(r\\) only detects straight-line patterns. Points on a U-shaped curve can have \\(r\\) near 0 and still be closely related."),
] } ],
sum: ["\\(S_{xy}\\) adds the products of distances from the means: positive for uphill, negative for downhill.", "\\(r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}\\), always from \\(-1\\) to 1.", "Interpret in context: \"as … increases, … tends to …\".", "Correlation isn't cause, and \\(r\\) only measures straight-line patterns.", "Coding with adding or positive multiplying leaves \\(r\\) unchanged."] },

"ma-s1-cor.1": { mins: 20,
goal: "find a regression line, interpret its gradient and intercept in context, judge predictions, and uncode a line.",
know: ["Straight lines: \\(y = a + bx\\) has gradient \\(b\\) and intercept \\(a\\).", "\\(S_{xx}\\) and \\(S_{xy}\\)."],
parts: [
{ h: "The best line, and what \"best\" means", b: [
P("Many lines could go through a cloud of points. We choose the one that predicts \\(y\\) best. For each point, measure the **vertical** gap between the real \\(y\\) and the line's \\(y\\) (the **residual**). Square the gaps, add them up, and pick the line that makes that total as small as possible. That's the **least squares regression line of \\(y\\) on \\(x\\)**."),
P("Vertical gaps, because it's \\(y\\) we're predicting. So \\(x\\) must be the **explanatory** variable (the one you choose or that comes first) and \\(y\\) the **response**."),
K("Regression line of y on x", ["\\(y = a + bx\\), with \\(b = \\dfrac{S_{xy}}{S_{xx}}\\) and \\(a = \\bar{y} - b\\bar{x}\\)", "It always passes through \\((\\bar{x}, \\bar{y})\\). That's where the formula for \\(a\\) comes from."]),
X("Foundation", "For 10 pairs, \\(\\sum x = 60\\), \\(\\sum y = 150\\), \\(S_{xx} = 80\\), \\(S_{xy} = 100\\). Find the regression line of \\(y\\) on \\(x\\).", ["\\(b = \\frac{100}{80} = 1.25\\).", "\\(\\bar{x} = 6\\), \\(\\bar{y} = 15\\), so \\(a = 15 - 1.25 \\times 6 = 7.5\\).", "\\(y = 7.5 + 1.25x\\)."], "\\(y = 7.5 + 1.25x\\)"),
W("\\(b = \\dfrac{S_{xy}}{S_{yy}}\\), or \\(b = r\\).", "For \\(y\\) on \\(x\\), divide by \\(S_{xx}\\).", "\\(r\\) measures how closely the points follow a line. \\(b\\) says how steep the line is. A very steep line can have a weak \\(r\\)."),
N("\\(b = 2.5\\), \\(\\bar{x} = 8\\), \\(\\bar{y} = 31\\). Find \\(a\\).", 11, "\\(11\\)", "\\(a = 31 - 2.5 \\times 8 = 11\\)."),
] },
{ h: "Saying what it means", b: [
P("\\(b\\): how much \\(y\\) changes, on average, **for each extra 1 unit** of \\(x\\). \\(a\\): the value of \\(y\\) when \\(x = 0\\). Always give units, and only interpret \\(a\\) if \\(x = 0\\) makes sense."),
X("Exam", "For plants given \\(x\\) g of fertiliser (\\(2 \\leq x \\leq 10\\)), the height \\(y\\) cm after a month follows \\(y = 14.2 + 1.8x\\). (a) Interpret 1.8. (b) Predict the height for 6 g. (c) Comment on using the line for 40 g.", ["(a) Each extra gram of fertiliser is associated with an extra 1.8 cm of height, on average.", "(b) \\(14.2 + 1.8 \\times 6 = 25.0\\) cm.", "(c) 40 g is far outside the data (2 to 10 g). This is **extrapolation** and is unreliable: too much fertiliser might even harm the plants."], "(a) 1.8 cm per gram (b) 25.0 cm (c) unreliable, outside the data"),
C("The line \\(y = a + bx\\) predicts sales \\(y\\) from temperature \\(x\\). Someone wants to use it to predict the temperature from the sales. What's the problem?", ["The line of \\(y\\) on \\(x\\) is for predicting \\(y\\) from \\(x\\), not the reverse", "There's no problem: just rearrange it", "Temperature can't be predicted", "\\(r\\) would change"], 0, "It was chosen to make the **vertical** gaps small, so it's only the best line for predicting \\(y\\)."),
] },
{ h: "Coded data", b: [
P("If the line was found for coded variables, put the coding formulas back in and rearrange. Treat it as ordinary algebra."),
X("A*", "Coded data \\(p = \\dfrac{x - 30}{10}\\) and \\(q = 2y\\) give the regression line \\(q = 9 + 4p\\). (a) Find the regression line of \\(y\\) on \\(x\\). (b) The mean of \\(x\\) is 45. Find the mean of \\(y\\).", ["(a) Substitute: \\(2y = 9 + 4 \\times \\dfrac{x - 30}{10}\\).", "\\(2y = 9 + 0.4x - 12 = -3 + 0.4x\\).", "\\(y = -1.5 + 0.2x\\).", "(b) The line passes through the mean point: \\(\\bar{y} = -1.5 + 0.2 \\times 45 = 7.5\\)."], "(a) \\(y = -1.5 + 0.2x\\) (b) 7.5"),
W("Just replace \\(p\\) with \\(x\\) and \\(q\\) with \\(y\\): \\(y = 9 + 4x\\).", "Substitute the whole coding formula.", "\\(p\\) and \\(x\\) are different numbers: \\(x = 45\\) gives \\(p = 1.5\\)."),
N("A line is \\(w = 5 + 0.3v\\), where \\(v = x - 100\\) and \\(w = y\\). Predict \\(y\\) when \\(x = 120\\).", 11, "\\(11\\)", "\\(v = 20\\), so \\(w = 5 + 6 = 11\\)."),
] } ],
sum: ["Least squares: the line that makes the total of the squared vertical gaps as small as possible.", "\\(b = \\frac{S_{xy}}{S_{xx}}\\), \\(a = \\bar{y} - b\\bar{x}\\), through \\((\\bar{x}, \\bar{y})\\).", "\\(b\\) is the change in \\(y\\) for each extra unit of \\(x\\): say it in context with units.", "Inside the data range: reliable. Outside (extrapolation): unreliable.", "Coded line: substitute the full coding formulas and rearrange."] },

"ma-s1-drv.0": { mins: 20,
goal: "use probability distributions given as tables or formulas, find unknown constants, and work with the cumulative distribution function.",
know: ["Probabilities add to 1.", "Solving linear and quadratic equations."],
parts: [
{ h: "A number that depends on chance", b: [
P("A **random variable** is a number decided by chance, such as the score on a die. We write \\(X\\) (capital) for the variable and \\(x\\) (small) for a particular value it might take. So \\(P(X = x)\\) means \"the probability that the score is \\(x\\)\"."),
P("**Discrete** means it takes separate values, like 0, 1, 2. Its **distribution** lists every value with its probability. Something must happen, so they add to 1, and that one fact finds most unknown constants."),
K("Every discrete distribution", ["\\(\\sum P(X = x) = 1\\), and every probability is between 0 and 1."]),
X("Foundation", "\\(P(X = x) = kx^2\\) for \\(x = 1, 2, 3\\). Find \\(k\\) and \\(P(X > 1)\\).", ["Turn the formula into a table: \\(k, 4k, 9k\\).", "\\(14k = 1\\), so \\(k = \\frac{1}{14}\\).", "\\(P(X > 1) = \\frac{4}{14} + \\frac{9}{14} = \\frac{13}{14}\\)."], "\\(k = \\frac{1}{14}\\), \\(\\frac{13}{14}\\)"),
N("\\(P(X = x) = c(5 - x)\\) for \\(x = 1, 2, 3, 4\\). Find \\(c\\).", 0.1, "\\(0.1\\)", "\\(4c + 3c + 2c + c = 10c = 1\\).", 0.001),
] },
{ h: "Inequalities and given", b: [
P("With whole-number values, think about **which numbers** are included, and list them."),
T(["Statement (values 0, 1, 2, 3, 4)", "Includes"], ["\\(X < 3\\)", "0, 1, 2"], ["\\(X \\leq 3\\)", "0, 1, 2, 3"], ["\\(X > 1\\)", "2, 3, 4"], ["\\(1 < X \\leq 3\\)", "2, 3"]),
X("Exam", "\\(X\\) takes values \\(-1, 0, 2, 3\\) with probabilities \\(0.2, a, 0.3, b\\). \\(P(X > 0) = 0.45\\). Find \\(a\\) and \\(b\\), and \\(P(X = 3 \\mid X > 0)\\).", ["\\(X > 0\\) means 2 or 3: \\(0.3 + b = 0.45\\), so \\(b = 0.15\\).", "Total 1: \\(0.2 + a + 0.45 = 1\\), so \\(a = 0.35\\).", "\\(P(X = 3 \\mid X > 0) = \\dfrac{0.15}{0.45} = \\frac{1}{3}\\)."], "\\(a = 0.35\\), \\(b = 0.15\\), \\(\\frac{1}{3}\\)"),
C("\\(X\\) takes the values 1, 2, 3, 4, 5. Which is the same as \\(P(X \\geq 3)\\)?", ["\\(1 - P(X \\leq 3)\\)", "\\(1 - P(X < 2)\\)", "\\(P(X > 3)\\)", "\\(1 - P(X \\leq 2)\\)"], 3, "\"Not 3 or more\" means 2 or less. Using \\(P(X \\leq 3)\\) would throw away the 3 itself."),
] },
{ h: "The cumulative distribution function", b: [
P("\\(F(x) = P(X \\leq x)\\): the running total of the probabilities. It climbs from 0 to 1. To get a single probability back, subtract neighbours, because the jump at \\(x\\) is exactly the probability of \\(x\\)."),
K("Cumulative distribution function", ["\\(F(x) = P(X \\leq x)\\)", "\\(P(X = x) = F(x) - F(\\text{previous value})\\)", "\\(F(\\text{largest value}) = 1\\)"]),
W("\\(F(3) = P(X = 3)\\)", "\\(F(3) = P(X \\leq 3)\\), everything up to and including 3.", "\\(F\\) accumulates. \\(P(X = 3) = F(3) - F(2)\\)."),
X("Exam", "\\(X\\) takes the values 1, 2, 3, 4, with \\(F(1) = 0.1\\), \\(F(2) = 0.35\\), \\(F(3) = 0.8\\), \\(F(4) = 1\\). Find \\(P(X = 3)\\), \\(P(2 \\leq X < 4)\\) and \\(F(2.7)\\).", ["\\(P(X = 3) = 0.8 - 0.35 = 0.45\\).", "\\(2 \\leq X < 4\\) means 2 or 3: \\(F(3) - F(1) = 0.7\\).", "\\(F(2.7) = P(X \\leq 2.7)\\). \\(X\\) can't be between 2 and 3, so this is \\(F(2) = 0.35\\)."], "0.45, 0.7, 0.35"),
X("A*", "\\(X\\) takes the values 1, 2 and 3, with \\(F(x) = \\dfrac{x^2 + kx}{18}\\). Find \\(k\\), and the probability distribution of \\(X\\).", ["The largest value has \\(F(3) = 1\\): \\(\\dfrac{9 + 3k}{18} = 1\\), so \\(k = 3\\).", "\\(F(1) = \\frac{4}{18}\\), \\(F(2) = \\frac{10}{18}\\), \\(F(3) = 1\\).", "\\(P(X = 1) = \\frac{4}{18} = \\frac{2}{9}\\); \\(P(X = 2) = \\frac{6}{18} = \\frac{1}{3}\\); \\(P(X = 3) = \\frac{8}{18} = \\frac{4}{9}\\).", "Check: \\(\\frac{2}{9} + \\frac{3}{9} + \\frac{4}{9} = 1\\)."], "\\(k = 3\\); probabilities \\(\\frac{2}{9}, \\frac{1}{3}, \\frac{4}{9}\\)"),
N("\\(F(4) = 0.62\\) and \\(P(X = 5) = 0.13\\), where \\(X\\) takes whole-number values. Find \\(P(X > 5)\\).", 0.25, "\\(0.25\\)", "\\(F(5) = 0.62 + 0.13 = 0.75\\), so \\(P(X > 5) = 0.25\\).", 0.001),
] } ],
sum: ["The probabilities of a discrete random variable add to 1: use this to find constants.", "Turn formulas into tables.", "For inequalities, list which values are included.", "\\(F(x) = P(X \\leq x)\\) is a running total. Subtract neighbours to get single probabilities.", "\\(F(\\text{largest value}) = 1\\)."] },

"ma-s1-drv.1": { mins: 25,
goal: "find and interpret the expected value and variance, and use the rules for \\(aX + b\\).",
know: ["Probability distributions as tables.", "Mean and variance of data: mean of the squares − square of the mean."],
parts: [
{ h: "The long-run average", b: [
P("A game pays £0 with probability 0.5, £1 with probability 0.3 and £5 with probability 0.2. Play 100 times and you'd expect about 50 zeros, 30 ones and 20 fives: £130 altogether, £1.30 per game. That's the **expected value**. You'd never win £1.30 in one game. It's the average over many."),
P("We could have skipped the 100: \\(0 \\times 0.5 + 1 \\times 0.3 + 5 \\times 0.2 = 1.3\\). Multiply each value by its probability and add."),
K("Expected value and variance", ["\\(E(X) = \\sum xP(X = x)\\)", "\\(E(X^2) = \\sum x^2P(X = x)\\)", "\\(\\text{Var}(X) = E(X^2) - [E(X)]^2\\): mean of the squares − square of the mean, just as for data"]),
X("Foundation", "\\(X\\) takes the values 1, 2, 4 with probabilities 0.3, 0.5, 0.2. Find \\(E(X)\\) and \\(\\text{Var}(X)\\).", ["\\(E(X) = 0.3 + 1.0 + 0.8 = 2.1\\).", "\\(E(X^2) = 1 \\times 0.3 + 4 \\times 0.5 + 16 \\times 0.2 = 5.5\\).", "\\(\\text{Var}(X) = 5.5 - 2.1^2 = 5.5 - 4.41 = 1.09\\)."], "2.1 and 1.09"),
W("For \\(E(X^2)\\), square the probabilities too.", "Square only the values of \\(x\\).", "The value becomes \\(x^2\\), but how likely it is hasn't changed."),
N("A fair coin is tossed. You win £6 for heads and lose £2 for tails. What is your expected gain per toss, in £?", 2, "\\(2\\)", "\\(6 \\times 0.5 + (-2) \\times 0.5 = 2\\). A loss is a negative value."),
] },
{ h: "Scaling and shifting", b: [
P("Let \\(Y = 2X + 3\\): double every score, then add 3. The average is doubled and then goes up by 3. But the **spread** is only affected by the doubling, and since variance uses squared distances, it's multiplied by \\(2^2 = 4\\)."),
K("For constants a and b", ["\\(E(aX + b) = aE(X) + b\\)", "\\(\\text{Var}(aX + b) = a^2\\text{Var}(X)\\)"]),
W("\\(\\text{Var}(5 - 2X) = 5 - 2\\text{Var}(X)\\) or \\(-2\\text{Var}(X)\\)", "\\(\\text{Var}(5 - 2X) = (-2)^2\\text{Var}(X) = 4\\text{Var}(X)\\)", "The 5 shifts without spreading. The \\(-2\\) flips and doubles, and squaring makes it positive. A variance can't be negative."),
X("Exam", "\\(E(X) = 3\\) and \\(\\text{Var}(X) = 2\\). Find (a) \\(E(4X - 1)\\) (b) \\(\\text{Var}(4X - 1)\\) (c) \\(E(X^2)\\) (d) \\(\\text{Var}(7 - 3X)\\).", ["(a) \\(4 \\times 3 - 1 = 11\\).", "(b) \\(16 \\times 2 = 32\\).", "(c) Rearrange the variance formula: \\(E(X^2) = \\text{Var}(X) + [E(X)]^2 = 2 + 9 = 11\\).", "(d) \\(9 \\times 2 = 18\\)."], "11, 32, 11, 18"),
N("\\(\\text{Var}(X) = 5\\). Find \\(\\text{Var}(3X + 10)\\).", 45, "\\(45\\)", "\\(3^2 \\times 5 = 45\\). The 10 has no effect."),
] },
{ h: "Unknown probabilities, and comparing X with Y", b: [
P("A common question has two unknown probabilities. Two equations come from \"they add to 1\" and \"the mean is …\". After that, they may ask about a relation such as \\(P(3X - 2 > X + 1)\\): simplify it to an inequality in \\(X\\) first."),
X("A*", "\\(X\\) takes the values \\(-2, 0, 1, 3\\) with probabilities \\(0.1, p, q, 0.25\\), and \\(E(X) = 0.95\\). (a) Find \\(p\\) and \\(q\\). (b) Find \\(\\text{Var}(X)\\). (c) \\(Y = 4 - 2X\\). Find \\(P(Y > X)\\).", ["(a) \\(E(X) = -0.2 + 0 + q + 0.75 = 0.95\\), so \\(q = 0.4\\). Then \\(p = 1 - 0.1 - 0.4 - 0.25 = 0.25\\).", "(b) \\(E(X^2) = 4(0.1) + 0 + 0.4 + 9(0.25) = 3.05\\). \\(\\text{Var}(X) = 3.05 - 0.95^2 = 2.1475\\).", "(c) \\(4 - 2X > X\\) means \\(3X < 4\\), so \\(X < \\frac{4}{3}\\).", "That includes \\(-2, 0, 1\\): \\(0.1 + 0.25 + 0.4 = 0.75\\)."], "(a) \\(p = 0.25\\), \\(q = 0.4\\) (b) 2.1475 (c) 0.75"),
W("\\(E\\left(\\dfrac{1}{X}\\right) = \\dfrac{1}{E(X)}\\)", "Work it out from the table: \\(\\sum \\frac{1}{x}P(X = x)\\).", "The shortcuts only work for \\(aX + b\\). For \\(X\\) equal to 1 or 2 with probability \\(\\frac{1}{2}\\) each, \\(E(\\frac{1}{X}) = 0.75\\) but \\(\\frac{1}{E(X)} = 0.667\\)."),
C("\\(X\\) is symmetrical about 5. What is \\(E(X)\\)?", ["\\(5\\)", "It depends on the variance", "\\(2.5\\)", "\\(0\\)"], 0, "Values on each side balance exactly, so the average is the centre. Say \"by symmetry\" and you don't need any calculation."),
] } ],
sum: ["\\(E(X) = \\sum xP(X = x)\\) is the long-run average.", "\\(\\text{Var}(X) = E(X^2) - [E(X)]^2\\). Square the values, not the probabilities.", "\\(E(aX + b) = aE(X) + b\\), but \\(\\text{Var}(aX + b) = a^2\\text{Var}(X)\\).", "Two unknowns: total 1, and the given mean.", "For \\(P(Y > X)\\), write \\(Y\\) in terms of \\(X\\) and solve the inequality first."] },

"ma-s1-drv.2": { mins: 15,
goal: "recognise when every outcome is equally likely, use the quick formulas safely, and count outcomes for two independent trials.",
know: ["\\(E(X)\\), \\(\\text{Var}(X)\\) and the rules for \\(aX + b\\).", "Listing outcomes in a grid."],
parts: [
{ h: "Everything equally likely", b: [
P("A fair die, a fair spinner, a raffle ticket picked at random: every value has the same probability. That's a **discrete uniform distribution**. Its graph is a row of equal bars."),
P("The mean of 1 to \\(n\\) must be in the middle, by symmetry: halfway between 1 and \\(n\\), which is \\(\\dfrac{n + 1}{2}\\)."),
K("X uniform on 1, 2, …, n", ["\\(P(X = x) = \\dfrac{1}{n}\\)", "\\(E(X) = \\dfrac{n + 1}{2}\\), \\(\\quad\\text{Var}(X) = \\dfrac{n^2 - 1}{12}\\)", "Only for the values 1, 2, 3, …, \\(n\\)."]),
X("Foundation", "A fair 8-sided die has faces 1 to 8. Find the mean and variance of the score, and \\(P(X > E(X))\\).", ["\\(E(X) = \\frac{9}{2} = 4.5\\).", "\\(\\text{Var}(X) = \\frac{64 - 1}{12} = 5.25\\).", "\\(X > 4.5\\) means 5, 6, 7 or 8: \\(\\frac{4}{8} = 0.5\\)."], "4.5, 5.25, 0.5"),
N("\\(X\\) is uniform on 1, 2, …, \\(n\\) and \\(E(X) = 10\\). Find \\(n\\).", 19, "\\(19\\)", "\\(\\frac{n + 1}{2} = 10\\), so \\(n = 19\\). Not 20: the middle of 1 to 20 is 10.5."),
] },
{ h: "When the values aren't 1 to n", b: [
P("If a spinner shows 5, 10, 15, 20, the formulas don't apply directly. But \\(Y = 5X\\), where \\(X\\) is uniform on 1 to 4. So find \\(E(X)\\) and \\(\\text{Var}(X)\\) and use the scaling rules."),
W("For the values 0, 1, 2, …, 9, \\(E(X) = \\frac{9 + 1}{2} = 5\\).", "It is 4.5.", "These values start at 0, not 1. They're one less than 1 to 10, so the mean is \\(5.5 - 1 = 4.5\\)."),
X("Exam", "A spinner is equally likely to show 3, 7, 11, 15 or 19. Find the mean and variance of its score \\(Y\\).", ["The values go up in 4s: \\(Y = 4X - 1\\), where \\(X\\) is uniform on 1 to 5. (Check: \\(X = 1\\) gives 3, \\(X = 5\\) gives 19.)", "\\(E(X) = 3\\) and \\(\\text{Var}(X) = \\frac{24}{12} = 2\\).", "\\(E(Y) = 4 \\times 3 - 1 = 11\\).", "\\(\\text{Var}(Y) = 16 \\times 2 = 32\\)."], "11 and 32"),
P("Working straight from the definitions, \\(\\sum y \\times \\frac{1}{5}\\) and so on, gives the same answers. With only five values that's just as quick."),
C("Which of these would a discrete uniform distribution model well?", ["The number of heads in 4 coin tosses", "The height of a randomly chosen student", "The last digit of a randomly chosen phone number", "The total of two dice"], 2, "The ten digits 0 to 9 are about equally likely. Totals and numbers of heads pile up in the middle, and height is continuous."),
] },
{ h: "Two goes", b: [
P("When you spin twice, draw a grid of all the equally likely pairs. Counting squares is quicker and safer than trying to remember every combination."),
X("A*", "A fair spinner shows 1, 2, 3 or 4. It is spun twice. \\(S\\) is the total. (a) Find \\(P(S = 5)\\). (b) Find \\(P(\\text{second} > \\text{first})\\). (c) Given that the total is 5, find the probability that the second spin is greater than the first.", ["There are \\(4 \\times 4 = 16\\) equally likely pairs.", "(a) Total 5: (1,4), (2,3), (3,2), (4,1). \\(\\frac{4}{16} = \\frac{1}{4}\\).", "(b) 4 of the 16 pairs are equal, and the other 12 split evenly by symmetry: 6 pairs. \\(\\frac{6}{16} = \\frac{3}{8}\\).", "(c) Of the 4 pairs with total 5, (1,4) and (2,3) have the second greater: \\(\\frac{2}{4} = \\frac{1}{2}\\)."], "(a) \\(\\frac{1}{4}\\) (b) \\(\\frac{3}{8}\\) (c) \\(\\frac{1}{2}\\)"),
N("A fair die (1 to 6) is rolled twice. Find the probability that both scores are greater than 4. Give a fraction.", 0.11111, "\\(\\frac{1}{9}\\)", "Greater than 4 means 5 or 6: \\(\\frac{2}{6} \\times \\frac{2}{6} = \\frac{1}{9}\\).", 0.002),
] } ],
sum: ["Uniform: every value has probability \\(\\frac{1}{n}\\).", "For 1 to \\(n\\) only: mean \\(\\frac{n + 1}{2}\\), variance \\(\\frac{n^2 - 1}{12}\\).", "Other equally spaced values: write them as \\(aX + b\\) and use the scaling rules.", "The mean is always the middle value, by symmetry.", "Two trials: draw the grid and count."] },

"ma-s1-nor.0": { mins: 25,
goal: "explain what the Normal distribution describes, standardise any value, and find probabilities for any region using tables or a calculator.",
know: ["Mean and standard deviation.", "Probability as an area or a proportion."],
parts: [
{ h: "The bell curve", b: [
P("Heights, masses of apples, errors in measurement: many things are built from lots of small influences adding up. Most values end up near the middle, and very large or very small ones are rare. The result is a symmetrical bell shape: the **Normal distribution**."),
P("It's continuous, so we don't ask for the probability of **exactly** 170 cm. We ask for a range, and the probability is the **area** under the curve over that range. The whole area is 1."),
G("A bell curve with the region within one standard deviation of the mean shaded", "About 68% of values lie within 1 standard deviation of the mean, about 95% within 2, and nearly all within 3.", { x: [-3.6, 3.6], y: [-0.05, 1.1], h: 210, noax: 1, s: [[bell, -1, 1]], c: [[bell]], l: [[-3.6, 0, 3.6, 0, "ax"], [0, 0, 0, 1]], tx: [[-2, "μ − 2σ"], [-1, "μ − σ"], [0, "μ"], [1, "μ + σ"], [2, "μ + 2σ"]], t: [[0, 0.4, "68%"]] }),
K("Notation", ["\\(X \\sim N(\\mu, \\sigma^2)\\): mean \\(\\mu\\), **variance** \\(\\sigma^2\\).", "\\(P(X < a) = P(X \\leq a)\\), because a single exact value has probability 0."]),
C("\\(X \\sim N(40, 16)\\). What is the standard deviation?", ["\\(16\\)", "\\(40\\)", "\\(4\\)", "\\(256\\)"], 2, "The second number is the variance. \\(\\sigma = \\sqrt{16} = 4\\)."),
] },
{ h: "Standardising: how many standard deviations away?", b: [
P("There are endless Normal distributions, but they're all the same shape, just shifted and stretched. So measure every value in **standard deviations from the mean**. That number is called \\(z\\), and one table (or your calculator) covers everything."),
K("Standardise", ["\\(z = \\dfrac{x - \\mu}{\\sigma}\\)", "\\(\\Phi(z) = P(Z < z)\\): the area to the **left** of \\(z\\), where \\(Z \\sim N(0, 1^2)\\)"]),
X("Foundation", "\\(X \\sim N(60, 5^2)\\). Find \\(P(X < 67)\\).", ["\\(z = \\dfrac{67 - 60}{5} = 1.4\\): 67 is 1.4 standard deviations above the mean.", "\\(P(Z < 1.4) = 0.9192\\).", "Sense check: 67 is above the mean, so the answer must be more than 0.5."], "0.9192"),
W("\\(X \\sim N(60, 25)\\): \\(z = \\dfrac{67 - 60}{25}\\)", "Divide by 5, the standard deviation.", "\\(z\\) counts standard deviations, not variances."),
N("\\(X \\sim N(200, 12^2)\\). What is \\(z\\) when \\(x = 182\\)?", -1.5, "\\(-1.5\\)", "\\(\\frac{182 - 200}{12} = -1.5\\). Negative, because 182 is below the mean."),
] },
{ h: "Right tails, left tails and ranges", b: [
P("The table only gives areas to the left of a **positive** \\(z\\). Everything else comes from two facts: the whole area is 1, and the curve is symmetrical. Sketch the curve, shade what you want, and it's clear what to do."),
T(["You want", "Use"], ["\\(P(Z > 1.2)\\)", "\\(1 - \\Phi(1.2)\\)"], ["\\(P(Z < -1.2)\\)", "\\(1 - \\Phi(1.2)\\) (mirror image of the line above)"], ["\\(P(Z > -1.2)\\)", "\\(\\Phi(1.2)\\)"], ["\\(P(a < Z < b)\\)", "\\(\\Phi(b) - \\Phi(a)\\)"]),
X("Exam", "The mass of an egg is modelled by \\(N(58, 4^2)\\) grams. Find the probability that an egg has a mass (a) over 63 g (b) between 52 g and 63 g.", ["(a) \\(z = \\frac{63 - 58}{4} = 1.25\\). \\(P(Z > 1.25) = 1 - 0.8944 = 0.1056\\).", "(b) For 52: \\(z = -1.5\\). \\(P(Z < -1.5) = 1 - 0.9332 = 0.0668\\).", "\\(P(-1.5 < Z < 1.25) = 0.8944 - 0.0668 = 0.8276\\)."], "(a) 0.1056 (b) 0.8276"),
W("\\(P(Z > 1.25) = 0.8944\\)", "\\(0.8944\\) is the area to the **left**. The right tail is 0.1056.", "A value above the mean can't have more than half the area beyond it. Compare with 0.5 every time."),
N("\\(X \\sim N(30, 4^2)\\). Find \\(P(X > 26)\\), to 4 decimal places.", 0.8413, "\\(0.8413\\)", "\\(z = -1\\). \\(P(Z > -1) = \\Phi(1) = 0.8413\\) by symmetry.", 0.0006),
] },
{ h: "Normal meets other probability", b: [
P("Longer questions use the Normal probability as a building block: several independent items, or a conditional probability. Find the Normal probability first, and then use your ordinary rules."),
X("A*", "Battery lives are modelled by \\(N(50, 8^2)\\) hours. (a) Find the probability that a battery lasts more than 54 hours. (b) Three batteries are chosen at random. Find the probability that exactly one lasts more than 54 hours. (c) A battery has already lasted 54 hours. Find the probability that it lasts more than 62 hours.", ["(a) \\(z = 0.5\\): \\(1 - 0.6915 = 0.3085\\).", "(b) Three possible positions for the long-lasting one: \\(3 \\times 0.3085 \\times 0.6915^2 = 0.443\\).", "(c) \\(P(X > 62 \\mid X > 54) = \\dfrac{P(X > 62)}{P(X > 54)}\\), because lasting over 62 includes lasting over 54.", "\\(P(X > 62)\\): \\(z = 1.5\\), \\(1 - 0.9332 = 0.0668\\).", "\\(\\dfrac{0.0668}{0.3085} = 0.217\\)."], "(a) 0.3085 (b) 0.443 (c) 0.217"),
C("For \\(X \\sim N(\\mu, \\sigma^2)\\), what is \\(P(X > \\mu)\\)?", ["It depends on \\(\\sigma\\)", "\\(0\\)", "\\(0.68\\)", "\\(0.5\\)"], 3, "The curve is symmetrical about the mean, so half the area is on each side."),
] } ],
sum: ["Normal: continuous, symmetrical, bell-shaped. Probability is area.", "In \\(N(\\mu, \\sigma^2)\\) the second number is the variance: square-root it.", "\\(z = \\frac{x - \\mu}{\\sigma}\\) counts standard deviations from the mean.", "Sketch and shade. Right tail: \\(1 - \\Phi\\). Negative \\(z\\): use symmetry. Range: subtract.", "Check whether the answer should be above or below 0.5."] },

"ma-s1-nor.1": { mins: 25,
goal: "work backwards from a probability to a value, and find an unknown mean or standard deviation (or both).",
know: ["\\(z = \\dfrac{x - \\mu}{\\sigma}\\).", "\\(\\Phi(z)\\) is the area to the left.", "Simultaneous equations."],
parts: [
{ h: "From area to value", b: [
P("\"The tallest 10% of plants get a prize. How tall must a plant be?\" This time you know the area and want the value. So run the process backwards: area → \\(z\\) → \\(x\\)."),
K("Working backwards", ["1. Sketch. Shade the area you know.", "2. Find \\(z\\) from the **percentage points** table (or inverse Normal on a calculator).", "3. Decide the sign: above the mean, \\(z\\) is positive; below, negative.", "4. \\(x = \\mu + z\\sigma\\)."]),
T(["Tail area \\(P(Z > z)\\)", "\\(z\\)"], ["0.2", "0.8416"], ["0.1", "1.2816"], ["0.05", "1.6449"], ["0.025", "1.9600"], ["0.01", "2.3263"]),
X("Foundation", "Plant heights are \\(N(80, 6^2)\\) cm. Find the height exceeded by the tallest 10%.", ["Upper tail 0.1: \\(z = 1.2816\\).", "\\(x = 80 + 1.2816 \\times 6 = 87.7\\) cm.", "Sense check: the tallest 10% are above average, and 87.7 is above 80."], "87.7 cm"),
W("\\(\\dfrac{x - 80}{6} = 0.1\\)", "\\(\\dfrac{x - 80}{6} = 1.2816\\)", "0.1 is an **area**. The left-hand side is a number of standard deviations, so it must equal a \\(z\\)-value."),
N("\\(X \\sim N(50, 10^2)\\) and \\(P(X < a) = 0.05\\). Find \\(a\\), to 3 significant figures.", 33.551, "\\(33.6\\)", "Only 5% is below \\(a\\), so \\(a\\) is below the mean: \\(z = -1.6449\\). \\(a = 50 - 16.449 = 33.6\\).", 0.004),
] },
{ h: "An unknown mean or standard deviation", b: [
P("The same equation \\(\\dfrac{x - \\mu}{\\sigma} = z\\) has four letters. Know any three and you can find the fourth."),
X("Exam", "A machine fills bottles with a mean of 505 ml. 2.5% of bottles contain less than 500 ml. The amounts are Normally distributed. Find the standard deviation.", ["Lower tail 0.025: \\(z = -1.96\\) (500 is below the mean).", "\\(\\dfrac{500 - 505}{\\sigma} = -1.96\\).", "\\(\\sigma = \\dfrac{5}{1.96} = 2.55\\) ml."], "2.55 ml"),
W("\\(\\dfrac{500 - 505}{\\sigma} = 1.96\\), so \\(\\sigma = -2.55\\).", "\\(z\\) is \\(-1.96\\), and \\(\\sigma\\) is positive.", "A standard deviation is never negative. If yours is, you've lost the sign of \\(z\\)."),
N("\\(X \\sim N(\\mu, 4^2)\\) and \\(P(X > 70) = 0.1\\). Find \\(\\mu\\), to 3 significant figures.", 64.874, "\\(64.9\\)", "\\(\\frac{70 - \\mu}{4} = 1.2816\\), so \\(\\mu = 70 - 5.126 = 64.9\\).", 0.003),
] },
{ h: "Both unknown", b: [
P("Two unknowns need two facts. Each probability gives one equation. Write both as \\(x = \\mu + z\\sigma\\), which makes them easy to subtract."),
X("Exam", "\\(X \\sim N(\\mu, \\sigma^2)\\), \\(P(X > 90) = 0.05\\) and \\(P(X < 60) = 0.2\\). Find \\(\\mu\\) and \\(\\sigma\\).", ["90: upper tail 0.05, \\(z = 1.6449\\). So \\(90 = \\mu + 1.6449\\sigma\\).", "60: lower tail 0.2, \\(z = -0.8416\\). So \\(60 = \\mu - 0.8416\\sigma\\).", "Subtract: \\(30 = 2.4865\\sigma\\), so \\(\\sigma = 12.065\\ldots\\)", "\\(\\mu = 60 + 0.8416 \\times 12.065\\ldots = 70.15\\ldots\\)", "Check: \\(\\mu\\) is between 60 and 90, and closer to 60 because more of the area lies beyond 60. Good."], "\\(\\mu = 70.2\\), \\(\\sigma = 12.1\\)"),
X("A*", "Exam marks are \\(N(\\mu, \\sigma^2)\\). 20% of students score less than 41, and the interquartile range is 18 marks. Using \\(P(Z < 0.6745) = 0.75\\), find \\(\\mu\\) and \\(\\sigma\\), and the lowest mark of the top 1%.", ["The upper quartile is \\(\\mu + 0.6745\\sigma\\) and the lower is \\(\\mu - 0.6745\\sigma\\), by symmetry.", "IQR: \\(2 \\times 0.6745\\sigma = 18\\), so \\(\\sigma = 13.343\\ldots\\)", "20% below 41: \\(41 = \\mu - 0.8416\\sigma\\), so \\(\\mu = 41 + 11.229\\ldots = 52.229\\ldots\\)", "Top 1%: \\(z = 2.3263\\). \\(x = 52.229\\ldots + 2.3263 \\times 13.343\\ldots = 83.27\\ldots\\), about 83.3."], "\\(\\mu = 52.2\\), \\(\\sigma = 13.3\\); about 83.3 marks"),
C("\\(P(X < 30) = 0.9\\). Which statement is true?", ["30 is above the mean", "30 is below the mean", "30 is the mean", "You can't tell"], 0, "90% of the values are below 30, which is more than half, so 30 is above the mean and \\(z\\) is positive."),
] } ],
sum: ["Area → \\(z\\) → \\(x = \\mu + z\\sigma\\).", "An equation with \\(\\frac{x - \\mu}{\\sigma}\\) must equal a \\(z\\)-value, never a probability.", "Below the mean: negative \\(z\\). Decide from the sketch.", "Use the 4-decimal values from the percentage points table.", "Two unknowns: two equations \\(x = \\mu + z\\sigma\\), then subtract."] },
});
})();
