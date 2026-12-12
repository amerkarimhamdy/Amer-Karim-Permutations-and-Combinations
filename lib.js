// Amer Karim Permutations and Combinations - the number of arrangements and selections with and without
// repetition, the round table, the arrangements of letters with repeats, and how many of them start or end
// with a given item (no DOM)
(function (root) {
  'use strict';

  function whole(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (Math.floor(n) !== n) throw new Error(name + ' لازم يكون عدد صحيح');
    return n;
  }

  function factorial(n) {
    var k = whole(n, 'العدد');
    if (k < 0) throw new Error('المضروب مش معروف للأعداد السالبة');
    if (k > 170) throw new Error('العدد كبير جداً على الحساب المباشر');
    var out = 1;
    for (var i = 2; i <= k; i++) out *= i;
    return out;
  }

  function permutations(n, r) {
    var N = whole(n, 'عدد العناصر'), R = whole(r, 'عدد المختار');
    if (N < 0 || R < 0) throw new Error('الأعداد مش ممكن تكون سالبة');
    if (R > N) throw new Error('عدد المختار أكبر من عدد العناصر');
    var out = 1;
    for (var i = 0; i < R; i++) out *= (N - i);
    return out;
  }

  function combinations(n, r) {
    var N = whole(n, 'عدد العناصر'), R = whole(r, 'عدد المختار');
    if (N < 0 || R < 0) throw new Error('الأعداد مش ممكن تكون سالبة');
    if (R > N) throw new Error('عدد المختار أكبر من عدد العناصر');
    var k = Math.min(R, N - R);
    var out = 1;
    for (var i = 1; i <= k; i++) out = out * (N - k + i) / i;
    return Math.round(out);
  }

  function permutationsWithRepetition(n, r) {
    var N = whole(n, 'عدد العناصر'), R = whole(r, 'عدد المختار');
    if (N < 1 || R < 0) throw new Error('عدد العناصر لازم يكون واحد على الأقل والمختار مش سالب');
    return Math.pow(N, R);
  }

  function combinationsWithRepetition(n, r) {
    var N = whole(n, 'عدد العناصر'), R = whole(r, 'عدد المختار');
    if (N < 1 || R < 0) throw new Error('عدد العناصر لازم يكون واحد على الأقل والمختار مش سالب');
    return combinations(N + R - 1, R);
  }

  function roundTable(n) {
    var N = whole(n, 'عدد الأشخاص');
    if (N < 1) throw new Error('لازم شخص واحد على الأقل');
    return factorial(N - 1);
  }

  function arrangementsOfLetters(word) {
    if (typeof word !== 'string') throw new Error('اكتب الكلمة كنص');
    var letters = word.replace(/\s+/g, '').split('');
    if (letters.length === 0) throw new Error('الكلمة فاضية');
    var counts = {};
    letters.forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
    var denominator = 1;
    var repeats = [];
    Object.keys(counts).forEach(function (c) {
      if (counts[c] > 1) { denominator *= factorial(counts[c]); repeats.push({ letter: c, count: counts[c] }); }
    });
    return {
      total: Math.round(factorial(letters.length) / denominator),
      letters: letters.length,
      repeats: repeats
    };
  }

  function fixing(word, options) {
    var o = options || {};
    var letters = word.replace(/\s+/g, '').split('');
    if (letters.length === 0) throw new Error('الكلمة فاضية');
    var total = arrangementsOfLetters(word).total;
    var fixedLetter = o.startsWith || o.endsWith;
    if (!fixedLetter) throw new Error('حدد startsWith أو endsWith');
    var at = letters.indexOf(fixedLetter);
    if (at === -1) throw new Error('الحرف "' + fixedLetter + '" مش في الكلمة');
    var rest = letters.slice(0, at).concat(letters.slice(at + 1)).join('');
    var restCount = arrangementsOfLetters(rest).total;
    return { count: restCount, rest: rest, total: total, share: restCount / total };
  }

  var api = {
    factorial: factorial,
    permutations: permutations,
    combinations: combinations,
    permutationsWithRepetition: permutationsWithRepetition,
    combinationsWithRepetition: combinationsWithRepetition,
    roundTable: roundTable,
    arrangementsOfLetters: arrangementsOfLetters,
    fixing: fixing
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PermComb = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);