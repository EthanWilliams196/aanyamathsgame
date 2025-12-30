// Question Bank - 20 Questions
const QUESTION_BANK = [
    {
        id: 1,
        initial: { left: "9 × 7", right: "48 + ?" },
        steps: [
            { template: "{} = 48 + ?", answer: 63, explanation: "Multiply 9 × 7" },
            { template: "63 - {} = ?", answer: 48, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 15, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 2,
        initial: { left: "17 + 26", right: "? + 11" },
        steps: [
            { template: "{} = ? + 11", answer: 43, explanation: "Add 17 + 26" },
            { template: "43 - {} = ?", answer: 11, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 32, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 3,
        initial: { left: "44 - 17", right: "? + 9" },
        steps: [
            { template: "{} = ? + 9", answer: 27, explanation: "Subtract 44 - 17" },
            { template: "27 - {} = ?", answer: 9, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 18, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 4,
        initial: { left: "8 × 9", right: "51 + ?" },
        steps: [
            { template: "{} = 51 + ?", answer: 72, explanation: "Multiply 8 × 9" },
            { template: "72 - {} = ?", answer: 51, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 21, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 5,
        initial: { left: "23 + 19", right: "? - 7" },
        steps: [
            { template: "{} = ? - 7", answer: 42, explanation: "Add 23 + 19" },
            { template: "42 + {} = ?", answer: 7, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 49, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 6,
        initial: { left: "53 - 28", right: "? + 13" },
        steps: [
            { template: "{} = ? + 13", answer: 25, explanation: "Subtract 53 - 28" },
            { template: "25 - {} = ?", answer: 13, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 12, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 7,
        initial: { left: "11 × 6", right: "47 + ?" },
        steps: [
            { template: "{} = 47 + ?", answer: 66, explanation: "Multiply 11 × 6" },
            { template: "66 - {} = ?", answer: 47, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 19, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 8,
        initial: { left: "61 - 34", right: "? + 8" },
        steps: [
            { template: "{} = ? + 8", answer: 27, explanation: "Subtract 61 - 34" },
            { template: "27 - {} = ?", answer: 8, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 19, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 9,
        initial: { left: "7 × 8", right: "? - 14" },
        steps: [
            { template: "{} = ? - 14", answer: 56, explanation: "Multiply 7 × 8" },
            { template: "56 + {} = ?", answer: 14, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 70, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 10,
        initial: { left: "38 + 27", right: "? + 22" },
        steps: [
            { template: "{} = ? + 22", answer: 65, explanation: "Add 38 + 27" },
            { template: "65 - {} = ?", answer: 22, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 43, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 11,
        initial: { left: "12 × 7", right: "? + 29" },
        steps: [
            { template: "{} = ? + 29", answer: 84, explanation: "Multiply 12 × 7" },
            { template: "84 - {} = ?", answer: 29, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 55, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 12,
        initial: { left: "76 - 39", right: "? - 6" },
        steps: [
            { template: "{} = ? - 6", answer: 37, explanation: "Subtract 76 - 39" },
            { template: "37 + {} = ?", answer: 6, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 43, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 13,
        initial: { left: "29 + 34", right: "? + 17" },
        steps: [
            { template: "{} = ? + 17", answer: 63, explanation: "Add 29 + 34" },
            { template: "63 - {} = ?", answer: 17, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 46, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 14,
        initial: { left: "9 × 8", right: "54 + ?" },
        steps: [
            { template: "{} = 54 + ?", answer: 72, explanation: "Multiply 9 × 8" },
            { template: "72 - {} = ?", answer: 54, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 18, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 15,
        initial: { left: "52 - 26", right: "? + 11" },
        steps: [
            { template: "{} = ? + 11", answer: 26, explanation: "Subtract 52 - 26" },
            { template: "26 - {} = ?", answer: 11, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 15, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 16,
        initial: { left: "11 × 9", right: "? - 23" },
        steps: [
            { template: "{} = ? - 23", answer: 99, explanation: "Multiply 11 × 9" },
            { template: "99 + {} = ?", answer: 23, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 122, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 17,
        initial: { left: "47 + 36", right: "? + 28" },
        steps: [
            { template: "{} = ? + 28", answer: 83, explanation: "Add 47 + 36" },
            { template: "83 - {} = ?", answer: 28, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 55, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 18,
        initial: { left: "68 - 41", right: "? + 14" },
        steps: [
            { template: "{} = ? + 14", answer: 27, explanation: "Subtract 68 - 41" },
            { template: "27 - {} = ?", answer: 14, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 13, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 19,
        initial: { left: "12 × 8", right: "? - 19" },
        steps: [
            { template: "{} = ? - 19", answer: 96, explanation: "Multiply 12 × 8" },
            { template: "96 + {} = ?", answer: 19, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 115, explanation: "Calculate the final answer" }
        ]
    },
    {
        id: 20,
        initial: { left: "33 + 49", right: "? - 16" },
        steps: [
            { template: "{} = ? - 16", answer: 82, explanation: "Add 33 + 49" },
            { template: "82 + {} = ?", answer: 16, explanation: "Rearrange to isolate ?" },
            { template: "? = {}", answer: 98, explanation: "Calculate the final answer" }
        ]
    }
];

