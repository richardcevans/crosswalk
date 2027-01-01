// Word bank. Add "ANSWER|Clue" lines (letters A-Z only) to grow it.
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
GALA|Fancy festive party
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
DIET|Common January undertaking
GYM|Crowded spot in early January
HOPE|What a new start brings
YEAR|365 days, usually`},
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
SOUP|Ladled course`},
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
BELL|Polite warning on a path`},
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
TOKEN|Proof of login`},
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
MOON|Tide maker`},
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
ACORN|Oak's start`}
];
