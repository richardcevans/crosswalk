// Word bank. Add "ANSWER|Clue" lines (letters A-Z only) to grow it.
// Lines below "---" join the puzzles on every date except 2027-01-01, so that grid stays put.
const THEMES = [
{name:"New Year", words:`
MIDNIGHT|When the old year clocks out
CONFETTI|Paper rain you'll find until March
FIREWORKS|They bloom loudly in the night sky
RESOLUTION|Promise often broken by February
CHAMPAGNE|Bubbly from a region of France
COUNTDOWN|Ten, nine, eight...
TOAST|Raised-glass tribute
KISS|Midnight smooch
SPARKLER|Handheld sizzler
JANUS|Two-faced Roman god who looks back and ahead
JANUARY|Month with a fresh page
BALLDROP|Big moment in Times Square
EVE|The night before
GALA|Black-tie bash that is an anagram of ALGA
CALENDAR|Thing you swap out today
GRAPES|Twelve are eaten at midnight in Spain
PARADE|Pasadena's New Year procession, for one
NOISEMAKER|Horn or rattle at a party
PARTY|Reason for a funny hat
CHEERS|Word with clinking glasses
MEMORIES|What you look back on
GOALS|Targets for the months ahead
FRESH|Like a clean start
BELLS|They ring out the old
MIDWINTER|Depth of the cold season
TWELVE|Number of strokes at midnight
DIET|Eating plan many start in January
GYM|Crowded spot in early January
HOPE|The one thing left in Pandora's box
YEAR|365 days, usually
---
AULDLANGSYNE|Song of old friendship sung at midnight
HOGMANAY|Scotland's New Year's Eve
BURNS|Poet linked to Auld Lang Syne
SCOTLAND|Home of Hogmanay
SPAIN|Where grapes mark each chime
TIMESSQUARE|Manhattan crowd magnet on December 31
PASADENA|Home of the Rose Parade
SYDNEY|Harbour city with famous fireworks
ROSES|Parade blooms
FLOAT|Decorated parade vehicle
FOOTBALL|Bowl game sport
REFLECT|Look back thoughtfully
RENEW|Make like new again
BEGIN|Get going
TOMORROW|The day after today
FUTURE|What lies ahead
CLOCK|Everyone watches it near midnight
CHIME|Sound of the hour
HORN|Party blower
STREAMER|Curly paper decoration
BALLOON|It floats or pops at a party
TIARA|Sparkly party headwear
TUXEDO|Black-tie outfit
SEQUINS|Shiny dots on a party dress
GLITTER|Sparkle that never leaves the carpet
FLUTE|Tall, narrow bubbly glass
BUBBLY|Sparkling wine, casually
CORK|It pops
PROSECCO|Italian sparkler
CAVA|Spanish sparkling wine
PUNCH|Party bowl drink
BUFFET|Help-yourself spread
DANCE|Boogie
KARAOKE|Sing along to a screen
FRIENDS|Good company
HOST|Party thrower
GUEST|Invited one
CROWD|Big gathering
HUG|Squeeze of affection
WISH|Birthday candle or midnight hope
LUCK|Fortune, good or bad
HOLIDAY|Day off to celebrate
WINTER|Season of January in Texas
CABBAGE|Leafy dish said to bring money
LENTILS|Coin-shaped good luck food
CORNBREAD|Golden side with black-eyed peas
HAM|Holiday roast from a pig
PLANNER|Book for scheduling the months
JOURNAL|Daily writing book
HABIT|Routine you hope will stick
BUDGET|Money plan
EXERCISE|Popular January pledge
BRUNCH|Late first meal of the day
PAJAMAS|Comfy outfit for a quiet January 1
SNOOZE|Button hit after a late night`},
{name:"Food", words:`
AVOCADO|Guacamole base
TORTILLA|Taco wrapper
CILANTRO|Herb some say tastes like soap
PAPRIKA|Red spice made from dried peppers
BRISKET|Texas barbecue favorite
TAMALE|Masa treat steamed in a husk
SAFFRON|Pricey threads from a crocus
NOODLE|Ramen strand
PRETZEL|Twisted snack
MUSTARD|Yellow squirt on a hot dog
HONEY|Bee's product
BASIL|Pesto leaf
OLIVE|Martini garnish
MANGO|Fruit with a large flat pit
GINGER|Zingy root
WAFFLE|Grid-patterned breakfast
BISCUIT|Gravy's partner
CUMIN|Earthy seed in chili
LENTIL|Tiny lens-shaped legume
PECAN|Texas state nut
YEAST|It makes dough rise
SALSA|Dip that shares its name with a dance
CURRY|Saucy spiced dish
BAGEL|Ring with a schmear
FUDGE|Dense chocolate square
PICKLE|Briny cucumber
SYRUP|Maple pour
NAAN|Tandoor flatbread
KALE|Curly leafy green
SOUP|Ladled course
QUESO|Cheesy Tex-Mex dip
FAJITA|Sizzling skillet strips
CHORIZO|Spicy sausage
OREGANO|Pizza herb
VANILLA|Flavor from an orchid pod
PAPAYA|Tropical fruit with black seeds
HUMMUS|Chickpea spread
RISOTTO|Creamy Italian rice
CHURRO|Fried cinnamon stick treat
GARLIC|Vampire repellent`},
{name:"On Two Wheels", words:`
PEDAL|Push it to go
SADDLE|Bike seat
SPOKE|Wire in a wheel
CHAIN|Linked loop that drives the rear wheel
HELMET|Brain bucket
SPROCKET|Toothed wheel
PELOTON|Main pack in a race
CADENCE|Pedaling rate
DERAILLEUR|Gear shifting mechanism
HANDLEBAR|Steering grip holder
BRAKE|Lever squeezed to slow down
TIRE|It goes flat at the worst time
PUMP|Flat fixer's tool
TANDEM|Bicycle built for two
CLIMB|Uphill effort
DRAFT|Ride closely to cut wind
SPRINT|All-out finish
GRAVEL|Loose surface for adventure riders
TRAIL|Off-road path
FRAME|Bike's skeleton
FORK|It holds the front wheel
HUB|Center of a wheel
VALVE|Presta or Schrader
CRANK|Arm that holds a pedal
JERSEY|Rider's shirt with back pockets
ROUTE|Planned way to go
SADDLEBAG|Small pouch under the seat
COAST|Roll without pedaling
GEAR|Low one helps on hills
BELL|Polite warning on a path
AXLE|Shaft a wheel turns on
ROTOR|Disc brake part
FENDER|Splash guard
CASSETTE|Rear cluster of cogs
BIDON|Water bottle, to a pro
CLEAT|It clips into a pedal
STEM|It connects handlebar to steerer
TUBE|Patch it after a flat
BONK|Run completely out of energy
CENTURY|100-mile ride`},
{name:"Tech and Linux", words:`
KERNEL|Core of an operating system
DAEMON|Background process
SHELL|Command interpreter
ROOT|All-powerful account
SUDO|Borrow superpowers for one command
CHMOD|Command that changes permissions
GREP|Search text for a pattern
MOUNT|Attach a filesystem
PATCH|Fix applied to software
SOLARIS|Sun's Unix
PACKET|Unit of network data
ROUTER|It forwards traffic between networks
FIREWALL|Traffic gatekeeper
SOCKET|Endpoint of a network connection
SCRIPT|File of commands
CRON|Job scheduler
PIPE|The | character
PROMPT|Where you type
SERVER|It answers clients
CLIENT|It makes requests
BINARY|Base two
CACHE|Fast temporary storage
COMMIT|Git snapshot
BRANCH|Parallel line in Git
LINUX|Penguin's system
VIM|Editor some struggle to quit
PING|Are you there?
SWAP|Disk space used as extra memory
HASH|One-way digest
TOKEN|Proof of login
CHOWN|Command that changes file ownership
ZFS|Filesystem born at Sun
CURSOR|Blinking marker
BACKUP|Copy you wish you had made
SUBNET|Slice of a network
THREAD|Lightweight unit of execution
SYSLOG|Classic Unix message logger
UPTIME|Bragging number for a server
REBOOT|Turn it off and on again
ALIAS|Command nickname`},
{name:"Outer Space", words:`
COMET|Icy visitor with a tail
NEBULA|Cloud where stars can form
GALAXY|Milky Way, for one
ORBIT|Path around a planet
METEOR|Shooting star
SATURN|Ringed giant
JUPITER|Largest planet
MERCURY|Closest planet to the sun
NEPTUNE|Windy blue outer planet
PLUTO|Demoted in 2006
ECLIPSE|One body shadows another
ASTEROID|Rocky belt resident
QUASAR|Brilliant distant galactic core
PULSAR|Spinning star that blinks
ROCKET|Launch vehicle
APOLLO|Moon program
TITAN|Saturn's largest moon
EUROPA|Icy moon of Jupiter
CRATER|Impact dent
GRAVITY|It keeps your feet down
LUNAR|Of the moon
SOLAR|Of the sun
COSMOS|The universe
NOVA|Sudden stellar flare-up
ORION|Hunter with a belt
VENUS|Hottest planet
MARS|The red one
PROBE|Uncrewed explorer
DWARF|Small kind of star or planet
MOON|Tide maker
URANUS|Planet that spins on its side
EARTH|Third from the sun
PHOBOS|Moon of Mars
AURORA|Polar light show
HUBBLE|Famous space telescope
MODULE|Section of a spacecraft
CORONA|Sun's outer atmosphere
ZENITH|Point directly overhead`},
{name:"Great Outdoors", words:`
CANYON|Deep gorge
MEADOW|Grassy field
BLUEBONNET|Texas state flower
CACTUS|Prickly desert plant
RIVER|It runs to the sea
SUMMIT|Mountain top
LANTERN|Camp light
TENT|Portable shelter
COMPASS|Needle that finds north
FOREST|Many trees
BEACH|Sandy shore
GLACIER|Slow river of ice
PRAIRIE|Wide grassland
MAGNOLIA|Big-blossomed Southern tree
MESQUITE|Smoky Texas wood
ARMADILLO|Armored digger
CARDINAL|Crested red bird
HERON|Long-legged wader
SUNRISE|Dawn show
THUNDER|Sound after lightning
PEBBLE|Small smooth stone
CAMPFIRE|S'mores station
HIKE|Long walk
TRAILHEAD|Where the walk begins
KAYAK|Double-bladed paddle craft
OASIS|Desert refuge
MARSH|Wetland
CLIFF|Steep drop
OWL|Night hooter
ACORN|Oak's start
PECAN|Texas state tree
AGAVE|Spiky desert plant
BOBCAT|Short-tailed wild feline
CREEK|Small stream
BUTTE|Steep lone hill
FALCON|Swift bird of prey
SPRING|Where water bubbles from the ground
TOAD|Warty hopper`}
];
