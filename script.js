document.addEventListener("DOMContentLoaded", () => {
  const cauldron = document.getElementById("cauldron");
  const spell = document.getElementById("spell");

  if (!cauldron || !spell) return; // segurança

  const spells = [
  "Amo quando você me oferece sua carícia e seu toque juntamente de um beijo ao longo de um dia corrido, assim me fzendo voltr para a terra!",
  "Amo quando você envolve os seus braços em mim durante a noite, pois você sabe que estou sempre com frio, mas sabe que eu não iria lhe pedir isso pois sei que iria te tirar de seu conforto pessoal...",
  "Me alegro quando você se alegra juntamente comigo perante às minhas conquistas, que se tornam ás tas também!",
  "Amo quando o assunto são melhorias pessoais, pois você não pensa duas vezes quando o assunto é melhorar pontos que poderiam desgastar a nossa união!"
 ];

  cauldron.addEventListener("click", () => {
    const randomSpell = spells[Math.floor(Math.random() * spells.length)];
    spell.textContent = randomSpell;
    spell.style.opacity = "1";
    // corzinha mágica diferente a cada clique
    spell.style.color = hsl(${Math.floor(Math.random() * 360)}, 80%, 70%);
  });
});