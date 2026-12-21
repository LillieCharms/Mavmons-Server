export const Items: {[itemid: string]: ModdedItemData} = {
	starniumz: {
		name: "Starnium Z",
		desc: "If held by Charms with Falling Star, can use Stars That Pierce the Sky.",
		spritenum: 687,
		onTakeItem: false,
		zMove: "Stars That Pierce the Sky",
		zMoveFrom: "Falling Star",
		itemUser: ["Charms"],
		num: -1,
		gen: 9,
	},
	earthlooplet: {
		name: "Earth Looplet",
		desc: "If Alexis, ignores hazard damage.",
		spritenum: 715,
		fling: {
			basePower: 80,
		},
		itemUser: ["Alexis"],
		num: -2,
		gen: 9,
		rating: 3,
		// Hazard Immunity implemented in moves.ts
	},
	//dianthite: {
		//name: "Dianthite",
		//desc: "If held by Diantha, can evolve into Diantha-Mega.",
		//spritenum: 625,
		//megaStone: "Diantha-Mega",
		//megaEvolves: "Diantha",
		//itemUser: ["Diantha"],
		//onTakeItem(item, source) {
			//if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			//return true;
		//},
		//num: -3,
		//gen: 9,
	//},
	shelteriumz: {
		name: "Shelterium Z",
		desc: "If held by Roaring Knight with Sword Tunnel, can use Crystal Nova.",
		spritenum: 686,
		onTakeItem: false,
		zMove: "Crystal Nova",
		zMoveFrom: "Sword Tunnel",
		itemUser: ["Roaring Knight"],
		num: -4,
		gen: 9,
	},
	lesbiumz: {
		name: "Lesbium Z",
		desc: "If held by Raiden Shogun with Musou Isshin, can use Musou no Hitotachi.",
		spritenum: 634,
		onTakeItem: false,
		zMove: "Musou no Hitotachi",
		zMoveFrom: "Musou Isshin",
		itemUser: ["Raiden Shogun"],
		num: -5,
		gen: 9,
	},
	justiceaxe: {
		name: "Justice Axe",
		desc: "If held by Susie, turn Slash into Rude Buster & turn OKHeal into BetterHeal.",
		onStart(pokemon) {
			for (const moveSlot of pokemon.moveSlots) {
				if (moveSlot.id === 'slash') {
					moveSlot.id = 'rudebuster';
					moveSlot.move = this.dex.moves.get('rudebuster').name;
				}

				if (moveSlot.id === 'okheal') {
					moveSlot.id = 'betterheal';
					moveSlot.move = this.dex.moves.get('betterheal').name;
				}
			}
		},
		onTakeItem(item, source) {
			this.add('c', 'Susie', `As if I would let YOU take this from me!`);
			return false;
		},
		itemUser: ["Susie"],
		num: -6,
		gen: 9,
	},
	kyuremscoldbrew: {
        name: "Kyurem's Cold Brew",
		desc: "Boosts the power of Ice type moves by 1.2x.",
        onPlate: "Ice",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Ice') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Ice",
		num: -7,
		gen: 9,
    },
	braziliandarkroast: {
        name: "Brazilian Dark Roast",
		desc: "Boosts the power of Dark type moves by 1.2x.",
        onPlate: "Dark",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Dark') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Dark",
		num: -8,
		gen: 9,
    },
	dianthasauroralfrappe: {
        name: "Diantha's Auroral Frappe",
		desc: "Boosts the power of Fairy type moves by 1.2x.",
        onPlate: "Fairy",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Fairy') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Fairy",
		num: -9,
		gen: 9,
    },
	hexmaniacsphantasmalespresso: {
        name: "Hex Maniac's Phantasmal Espresso",
		desc: "Boosts the power of Ghost type moves by 1.2x.",
        onPlate: "Ghost",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Ghost') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Ghost",
		num: -10,
		gen: 9,
    },
	earthysumatra: {
        name: "Earthy Sumatra",
		desc: "Boosts the power of Ground type moves by 1.2x.",
        onPlate: "Ground",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Ground') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Ground",
		num: -11,
		gen: 9,
    },
	klarasintoxicatingjava: {
        name: "Klara's Intoxicating Java",
		desc: "Boosts the power of Poison type moves by 1.2x.",
        onPlate: "Poison",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Poison') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Poison",
		num: -12,
		gen: 9,
    },
	americano: {
        name: "Americano",
		desc: "Boosts the power of Water type moves by 1.2x.",
        onPlate: "Water",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Water') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Water",
		num: -13,
		gen: 9,
    },
	golisopotofjoe: {
        name: "Goliso-Pot of Joe",
		desc: "Boosts the power of Bug type moves by 1.2x.",
        onPlate: "Bug",
        onBasePower(basePower, user, target, move) {
			if (move.type === 'Bug') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 2008) || pokemon.baseSpecies.num === 2008) {
				return false;
			}
			return true;
		},
        forcedForme: "Randeez-Bug",
		num: -16,
		gen: 9,
    },
	holybreastplate: {
        name: "Holy Breastplate",
		desc: "If Alucard, deals 20% more damage and ignores indirect damage.",
        onBasePower(basePower, user, target, move) {
			if (user.baseSpecies.name.startsWith('Alucard')) {
				return this.chainModify([4915, 4096]);
			}
		},
		onDamage(damage, target, source, effect) {
			if (effect && effect.effectType === 'Move') {
					return damage;
			}
			if (effect && effect.effectType !== 'Move') {
					return 0;
			}
		},
		itemUser: ["Alucard"],
		num: -14,
		gen: 9,
    },
	utilityumbrella: {
		name: "Utility Umbrella",
		desc: "If held by a Pokemon it doesn't do anything.",
		spritenum: 718,
		num: 1123,
		gen: 8,
	},
	armorparts: {
		name: "Armor Parts",
		desc: "If X, reduce damage by 10% and changes Charge Up to Special Weapons Charge.",
		spritenum: 753,
		onSourceModifyDamage(damage, source, target, move) {
            return this.chainModify(0.9);
        },
		onStart(pokemon) {
			for (const moveSlot of pokemon.moveSlots) {
				if (moveSlot.id === 'chargeup') {
					moveSlot.id = 'specialweaponcharge';
					moveSlot.move = this.dex.moves.get('specialweaponcharge').name;
				}
			}
		},
		onTakeItem(item, source) {
			return false;
		},
		itemUser: ["X"],
		num: -15,
		gen: 9,
		rating: 4,
	},
	geniumz: {
		name: "Genium Z",
		desc: "If held by Geno with Moonblast, it can use Star Riders.",
		spritenum: 648,
		onTakeItem: false,
		zMove: "Star Riders",
		zMoveFrom: "Moonblast",
		itemUser: ["Geno"],
		num: -8,
		gen: 9,
	},
	spyniumz: {
		name: "Spynium Z",
		desc: "If held by Spy with Backstab, it can use Right Behind You.",
		spritenum: 646,
		onTakeItem: false,
		zMove: "Right Behind You",
		zMoveFrom: "Backstab",
		itemUser: ["Spy"],
		num: -9,
		gen: 9,
	},
};
