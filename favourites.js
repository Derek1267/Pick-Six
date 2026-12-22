// Award favourites shown at the top of the pick popup, best first.
// Built from betting odds and prediction markets in mid December 2026 (refreshed Dec 17). Names must match
// the players table (ESPN spelling, no accents). Team awards list team abbreviations.
// Awards not listed here fall back to: teams with the best record (team awards) or no list.

export const FAVOURITES_AS_OF = 'mid Dec 2026';

export const FAVOURITES = {
  nba: {
    mvp: ['Victor Wembanyama', 'Luka Doncic', 'Giannis Antetokounmpo', 'Jayson Tatum', 'Nikola Jokic'],
    dpoy: ['Victor Wembanyama', 'Rudy Gobert', 'Dyson Daniels', 'Ausar Thompson', 'Donovan Clingan'],
    roy: ['Darius Acuff Jr.', 'Yaxel Lendeborg', 'AJ Dybantsa', 'Cameron Boozer', 'Darryn Peterson'],
    smoy: ['Jrue Holiday', 'Payton Pritchard', 'Cam Spencer', 'Aaron Wiggins', 'Terrence Shannon Jr.'],
    mip: ['Davion Mitchell', 'Scottie Barnes', 'Ty Jerome', 'Jaden McDaniels', 'Ajay Mitchell'],
    clutch: ['Luka Doncic', 'Jalen Brunson', 'Jayson Tatum', 'Tyrese Maxey', 'Cade Cunningham'],
    coy: ['POR', 'MEM', 'HOU', 'LAL', 'MIN'],
  },
  nfl: {
    mvp: ['Brock Purdy', 'Joe Burrow', 'Josh Allen', 'Jahmyr Gibbs', 'Patrick Mahomes'],
    opoy: ['Jaxon Smith-Njigba', 'Jahmyr Gibbs', 'Bijan Robinson', 'Caleb Williams', 'Chuba Hubbard'],
    dpoy: ['Fred Warner', 'Jeffery Simmons', 'Denzel Ward', 'Will Anderson Jr.', 'Boye Mafe'],
    oroy: ['Carnell Tate', 'Fernando Mendoza', 'KC Concepcion', 'Jonah Coleman', 'Makai Lemon'],
    droy: ['David Bailey', 'Arvell Reese', 'Jacob Rodriguez', 'Akheem Mesidor', 'Brandon Cisse'],
    cpoy: ['Patrick Mahomes', 'George Kittle', 'Fred Warner', 'Tank Dell', 'Cam Skattebo'],
    coy: ['SF', 'CLE', 'CHI', 'NYG', 'BUF'],
  },
  nhl: {
    hart: ['Connor McDavid', 'Kirill Kaprizov', 'Jack Hughes', 'Leon Draisaitl', 'Nikita Kucherov'],
    lindsay: ['Connor McDavid', 'Kirill Kaprizov', 'Jack Hughes', 'Leon Draisaitl'],
    norris: ['Evan Bouchard', 'Quinn Hughes', 'Cale Makar', 'Josh Morrissey', 'Matthew Schaefer'],
    calder: ['Cole Hutson', 'Jacob Fowler', 'Roman Kantserov', 'Ivar Stenberg', 'Trevor Connelly'],
    vezina: ['Jesper Wallstedt', 'Linus Ullmark', 'Connor Hellebuyck', 'Ilya Sorokin', 'Jake Oettinger'],
    selke: ['Joel Eriksson Ek', 'Anthony Cirelli', 'Nick Suzuki', 'Sebastian Aho'],
    artross: ['Connor McDavid', 'Sidney Crosby', 'Kirill Kaprizov', 'Leon Draisaitl'],
    rocket: ['Leon Draisaitl', 'Cutter Gauthier', 'Kyle Connor', 'Kirill Kaprizov', 'Connor McDavid'],
    adams: ['OTT', 'CAR', 'MIN', 'NSH', 'NJ'],
    byng: ['Jack Hughes'],
  },
  // No 2027 odds yet: last season's award finalists instead (see FAVOURITE_TITLE).
  mlb: {
    almvp: ['Yordan Alvarez', 'Junior Caminero', 'Bobby Witt Jr.'],
    nlmvp: ['Pete Crow-Armstrong'],
    alcy: ['Cam Schlittler', 'Dylan Cease', 'Parker Messick'],
    nlcy: ['Jacob Misiorowski', 'Chris Sale', 'Cristopher Sanchez'],
  },
};

// Heading over a sport's list when it isn't current betting favourites.
export const FAVOURITE_TITLE = { mlb: '2026 finalists' };

// Well-known players, roughly best first. Used for suggestions anywhere there are no odds:
// All-Star and year-end spots, and awards without a favourites list. Teams and positions come
// from the players table, so trades show up automatically; names not found there are skipped.
export const STARS = {
  nba: [
    // Top of the list follows this season's MVP odds (mid Dec 2026).
    'Victor Wembanyama', 'Luka Doncic', 'Giannis Antetokounmpo', 'Jayson Tatum', 'Nikola Jokic', 'Shai Gilgeous-Alexander',
    'Cade Cunningham', 'Anthony Edwards', 'Jalen Brunson', 'Donovan Mitchell', 'Tyrese Haliburton', 'Jaylen Brown',
    'Stephen Curry', 'LeBron James', 'Kevin Durant', 'Devin Booker', 'Karl-Anthony Towns', 'Jalen Williams', 'Chet Holmgren',
    'Evan Mobley', 'Paolo Banchero', 'Franz Wagner', 'Jamal Murray', 'Tyrese Maxey', 'Joel Embiid', 'Anthony Davis',
    'Kawhi Leonard', 'James Harden', 'De\'Aaron Fox', 'Trae Young', 'Jalen Johnson', 'Scottie Barnes', 'Alperen Sengun',
    'Amen Thompson', 'Bam Adebayo', 'Pascal Siakam', 'Zion Williamson', 'Domantas Sabonis', 'Lauri Markkanen', 'Ja Morant',
    'Jaren Jackson Jr.', 'Darius Garland', 'Derrick White', 'Ivica Zubac', 'Rudy Gobert', 'Ausar Thompson', 'Josh Hart',
    'OG Anunoby', 'Mikal Bridges', 'Dyson Daniels', 'Jalen Duren', 'Stephon Castle', 'Cooper Flagg',
  ],
  nfl: [
    'Josh Allen', 'Lamar Jackson', 'Joe Burrow', 'Patrick Mahomes', 'Jalen Hurts', 'Jayden Daniels', 'Brock Purdy', 'Justin Herbert',
    'Jared Goff', 'Baker Mayfield', 'Drake Maye', 'Trevor Lawrence', 'Saquon Barkley', 'Jahmyr Gibbs', 'Bijan Robinson',
    'Derrick Henry', 'Christian McCaffrey', 'Jonathan Taylor', "De'Von Achane", 'Josh Jacobs', 'Kyle Juszczyk', 'Patrick Ricard',
    "Ja'Marr Chase", 'Justin Jefferson', 'CeeDee Lamb', 'Puka Nacua', 'Amon-Ra St. Brown', 'Jaxon Smith-Njigba', 'Malik Nabers',
    'Nico Collins', 'A.J. Brown', 'Brian Thomas Jr.', 'Ladd McConkey', 'Trey McBride', 'Brock Bowers', 'George Kittle', 'Sam LaPorta',
    'Penei Sewell', 'Tristan Wirfs', 'Lane Johnson', 'Trent Williams', 'Rashawn Slater', 'Jordan Mailata', 'Quinn Meinerz',
    'Joe Thuney', 'Chris Lindstrom', 'Tyler Smith', 'Landon Dickerson', 'Creed Humphrey', 'Frank Ragnow', 'Tyler Linderbaum',
    'Myles Garrett', 'Micah Parsons', 'T.J. Watt', 'Will Anderson Jr.', 'Aidan Hutchinson', 'Nik Bonitto', 'Trey Hendrickson',
    'Maxx Crosby', 'Chris Jones', 'Dexter Lawrence II', 'Jalen Carter', 'Jeffery Simmons', 'Zach Allen', 'Fred Warner',
    'Roquan Smith', 'Zack Baun', 'Bobby Wagner', 'Jack Campbell', 'Patrick Surtain II', 'Derek Stingley Jr.', 'Sauce Gardner',
    'Christian Gonzalez', 'Kyle Hamilton', 'Kerby Joseph', 'Brian Branch', 'Xavier McKinney', 'Jessie Bates III',
    'Cooper DeJean', 'Brandon Aubrey', 'Cameron Dicker', 'Chris Boswell', 'Jordan Stout', 'Logan Cooke', 'Kavontae Turpin', 'Marvin Mims Jr.',
  ],
  nhl: [
    // Top of the list follows this season's Hart odds (mid Dec 2026).
    'Connor McDavid', 'Kirill Kaprizov', 'Jack Hughes', 'Leon Draisaitl', 'Nikita Kucherov', 'Nathan MacKinnon', 'Auston Matthews',
    'Macklin Celebrini', 'Cutter Gauthier',
    'David Pastrnak', 'Mitch Marner', 'Jack Eichel', 'Sidney Crosby', 'Matthew Tkachuk', 'Aleksander Barkov',
    'Mikko Rantanen', 'Kyle Connor', 'Artemi Panarin', 'Brady Tkachuk', 'Tim Stutzle', 'Sebastian Aho', 'Brayden Point',
    'Jason Robertson', 'Nick Suzuki', 'Cole Caufield', 'Clayton Keller', 'Martin Necas', 'William Nylander', 'Sam Reinhart',
    'Wyatt Johnston', 'Dylan Larkin', 'Adrian Kempe', 'Kevin Fiala', 'Tage Thompson', 'Jake Guentzel', 'Matt Boldy',
    'Cale Makar', 'Quinn Hughes', 'Zach Werenski', 'Evan Bouchard', 'Rasmus Dahlin', 'Roman Josi', 'Victor Hedman', 'Miro Heiskanen',
    'Adam Fox', 'Josh Morrissey', 'Lane Hutson', 'Moritz Seider', 'Jakob Chychrun', 'Noah Dobson', 'Charlie McAvoy', 'Jaccob Slavin',
    'Connor Hellebuyck', 'Andrei Vasilevskiy', 'Igor Shesterkin', 'Jake Oettinger', 'Ilya Sorokin', 'Jesper Wallstedt', 'Logan Thompson',
    'Sergei Bobrovsky', 'Jeremy Swayman', 'Linus Ullmark', 'Juuse Saros', 'Pyotr Kochetkov', 'Mackenzie Blackwood',
    'Thatcher Demko', 'Lukas Dostal', 'Dustin Wolf', 'Darcy Kuemper', 'Joey Daccord', 'Adin Hill', 'Stuart Skinner',
  ],
  mlb: [
    'Shohei Ohtani', 'Aaron Judge', 'Bobby Witt Jr.', 'Juan Soto', 'Cal Raleigh', 'Kyle Tucker', 'Mookie Betts', 'Freddie Freeman',
    'Jose Ramirez', 'Gunnar Henderson', 'Francisco Lindor', 'Julio Rodriguez', 'Pete Crow-Armstrong', 'Corbin Carroll', 'Ronald Acuna Jr.',
    'Fernando Tatis Jr.', 'Vladimir Guerrero Jr.', 'Yordan Alvarez', 'Junior Caminero', 'Kyle Schwarber', 'Pete Alonso', 'Matt Olson',
    'Bryce Harper', 'Manny Machado', 'Elly De La Cruz', 'Corey Seager', 'Jazz Chisholm Jr.', 'Ketel Marte', 'Jose Altuve',
    'Will Smith', 'William Contreras', 'Adley Rutschman', 'Salvador Perez', 'Riley Greene', 'Jackson Chourio', 'James Wood',
    'Wyatt Langford', 'Jarren Duran', 'Byron Buxton', 'Austin Riley', 'Rafael Devers', 'Brent Rooker', 'Marcell Ozuna',
    'Tarik Skubal', 'Paul Skenes', 'Garrett Crochet', 'Zack Wheeler', 'Cristopher Sanchez', 'Jacob Misiorowski', 'Chris Sale',
    'Logan Webb', 'Yoshinobu Yamamoto', 'Hunter Brown', 'Cam Schlittler', 'Dylan Cease', 'Max Fried', 'Logan Gilbert', 'Jacob deGrom',
    'Framber Valdez', 'Hunter Greene', 'Shota Imanaga', 'Bryan Woo', 'Emmanuel Clase', 'Josh Hader', 'Edwin Diaz', 'Mason Miller',
    'Andres Munoz', 'Cade Smith', 'Aroldis Chapman', 'Devin Williams', 'Robert Suarez', 'Jhoan Duran', 'Raisel Iglesias',
  ],
  mls: [
    'Lionel Messi', 'Denis Bouanga', 'Sam Surridge', 'Hany Mukhtar', 'Anders Dreyer', 'Evander', 'Diego Rossi', 'Cucho Hernandez',
    'Christian Benteke', 'Petar Musa', 'Philip Zinckernagel', 'Rodrigo De Paul', 'Luis Suarez', 'Hugo Cuypers', 'Brian White',
    'Sebastian Berhalter', 'Emil Forsberg', 'Carles Gil', 'Thiago Almada', 'Ricard Puig', 'Gabriel Pec', 'Jack McGlynn',
    'Diego Luna', 'Cristian Arango', 'Josef Martinez', 'Kevin Denkey', 'Dejan Joveljic', 'Wilfried Zaha', 'Tai Baribo',
    'Andres Reyes', 'Tristan Blackmon', 'Jakob Glesnes', 'Kai Wagner', 'Walker Zimmerman', 'Jordi Alba', 'Ranko Veselinovic',
    'Steven Moreira', 'Michael Boxall', 'Tim Parker', 'Alex Freeman', 'Andy Najar', 'DeAndre Yedlin', 'Miles Robinson',
    'Matt Freese', 'Dayne St. Clair', 'Roman Celentano', 'Yohei Takaoka', 'Brad Stuver', 'Kristijan Kahlina', 'Joe Willis', 'Hugo Lloris',
  ],
  nll: [
    'Dhane Smith', 'Jeff Teat', 'Josh Byrne', 'Mitch Jones', 'Chris Boushy', 'Connor Fields', 'Tyson Bell', 'Lyle Thompson',
    'Ryan Lee', 'Christian Del Bianco', 'Dillon Ward', 'Nick Rose', 'Matt Vinc', 'Frank Scigliano', 'Zach Higgins',
    'Mitch de Snoo', 'Latrell Harris', 'Graeme Hossack', 'Jake Withers', 'Reid Bowering', 'Zed Williams', 'Clarke Petterson',
    'Callum Crawford', 'Wesley Berg', 'Robert Church', 'Shayne Jackson', 'Jesse King', 'Tanner Cook', 'Ian MacKay', 'Randy Staats',
  ],
};

// Awards where a list of stars would be wrong (rookies, newcomers, comebacks): no suggestions.
export const NO_SUGGESTIONS = /roy|calder|rookie|young|newcomer|comeback|cpoy|teammate|sportsmanship|humanitarian|socialjustice|clemente|hustle|wpmoy|masterton|clancy|byng|goal$/;

// Pools for teams that only certain players can make. Rookie teams use the rookie favourites;
// All-Defensive uses known defenders. Anything not listed here uses STARS.
export const ROOKIES = {
  nba: ['Darius Acuff Jr.', 'Yaxel Lendeborg', 'AJ Dybantsa', 'Cameron Boozer', 'Darryn Peterson', 'Caleb Wilson'],
  nhl: ['Cole Hutson', 'Jacob Fowler', 'Roman Kantserov', 'Ivar Stenberg', 'Trevor Connelly', 'Michael Brandsegg-Nygard'],
};
export const DEFENDERS = {
  nba: ['Victor Wembanyama', 'Rudy Gobert', 'Dyson Daniels', 'Ausar Thompson', 'Donovan Clingan', 'Chet Holmgren', 'Bam Adebayo', 'Derrick White',
    'Jaren Jackson Jr.', 'Evan Mobley', 'OG Anunoby', 'Amen Thompson', 'Alex Caruso', 'Jrue Holiday', 'Herbert Jones', 'Luguentz Dort',
    'Draymond Green', 'Jalen Williams', 'Toumani Camara', 'Ivica Zubac', 'Mikal Bridges', 'Jalen Duren', 'Scottie Barnes'],
};
// Which pool a year-end or All-Star sheet draws from.
export function suggestionPool(sport, sheetId) {
  if (/rookie/.test(sheetId)) return { names: ROOKIES[sport] || [], title: 'Rookie favourites' };
  if (/alldef/.test(sheetId)) return { names: DEFENDERS[sport] || [], title: 'Suggestions' };
  return { names: STARS[sport] || [], title: 'Suggestions' };
}
