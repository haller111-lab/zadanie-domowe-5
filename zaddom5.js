const addNicknames = (people) => {
  return people.map(person => {
    const isValidFirstName = typeof person.firstName === 'string' && person.firstName.trim().length >= 3;
    const isValidLastName = typeof person.lastName === 'string' && person.lastName.trim().length >= 3;

    if (isValidFirstName && isValidLastName) {
      const namePart = person.firstName.trim().slice(-3).split('').reverse().join('');
      const surnamePart = person.lastName.trim().slice(0, 3).split('').reverse().join('');
      const combined = (namePart + surnamePart).toLowerCase();
      const finalNickname = combined.charAt(0).toUpperCase() + combined.slice(1);
      return { ...person, nickname: finalNickname };
    }
    return { ...person };
  });
};
const processUsersWithAge = (usersWithNicknames) => {
  return usersWithNicknames
    .filter(person => person.nickname !== undefined)
    .map((person, index) => {
      const nameAndSurnameLength = person.firstName.trim().length + person.lastName.trim().length;
      let finalAge;
      if (nameAndSurnameLength % 2 === 0) {
        finalAge = nameAndSurnameLength;
      } else {
        const keysToCount = ['firstName', 'lastName', 'nickname'];
        const keysLengthSum = keysToCount.reduce((acc, key) => acc + key.length, 0);
        const divisor = index === 0 ? 1 : index;
        finalAge = Math.ceil(keysLengthSum / divisor);
      }
      return { ...person, age: finalAge };
    });
};
const findCommonLetter = (usersWithAge) => {
  return usersWithAge.map(person => {
    const combinedText = (person.firstName + person.lastName + person.nickname)
      .toLowerCase()
      .replace(/\s+/g, '');
    const letterCounts = {};
    for (const char of combinedText) {
      letterCounts[char] = (letterCounts[char] || 0) + 1;
    }
    let mostCommon = { letter: '', count: 0 };
    for (const letter in letterCounts) {
      const count = letterCounts[letter];
      if (count > mostCommon.count || (count === mostCommon.count && letter < mostCommon.letter)) {
        mostCommon = { letter, count };
      }
    }
    return {
      ...person,
      mostCommonLetter: mostCommon
    };
  });
};
const inputData = [
  { firstName: false, lastName: 2 },
  { firstName: "Roman", lastName: "Kowalski" },
  { firstName: "Halina", lastName: "Malina" },
  { firstName: "B", lastName: "22" },
  { firstName: "Jan", lastName: "Nowak" },
  { firstName: "Kamil", lastName: null }
];
const step1 = addNicknames(inputData);
const step2 = processUsersAge(step1);
const finalResult = findCommonLetter(step2);
console.log(finalResult);
