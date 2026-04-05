interface AiMatch {
  keywords: string[];
  response: string;
}

const aiMatches: AiMatch[] = [
  {
    keywords: ['element', 'kallt', 'värme', 'varme', 'radiator'],
    response:
      'Om elementen är kalla: prova att öppna termostaten fullt i 30 minuter och kontrollera att inga möbler blockerar. Om problemet kvarstår skapar vi en felanmälan till förvaltaren direkt.'
  },
  {
    keywords: ['tvätt', 'tvatt', 'tvättstuga', 'tvattstuga', 'boka'],
    response:
      'Du bokar tvättstugan under fliken Tvättstuga. Välj dag, välj ledigt tidsblock och tryck Boka. Du kan ha max 2 aktiva bokningar per vecka.'
  },
  {
    keywords: ['sopor', 'miljöstuga', 'miljostuga', 'töms', 'toms'],
    response:
      'Hushållssopor hämtas måndag, onsdag och fredag. Miljöstugan kontrolleras dagligen av förvaltaren. Vid överfulla kärl: skapa ett tekniskt ärende.'
  },
  {
    keywords: ['hiss', 'fel på hissen', 'fel pa hissen', 'fastnat'],
    response:
      'Fel på hiss skickas till förvaltare och prioriteras högt. Om någon är fast i hissen: ring alltid journumret direkt på 08-500 900 10.'
  }
];

export const aiAssistantService = {
  getInstantAnswer(input: string): string | undefined {
    const normalized = input.toLowerCase();
    const match = aiMatches.find((entry) =>
      entry.keywords.some((keyword) => normalized.includes(keyword))
    );
    return match?.response;
  }
};
