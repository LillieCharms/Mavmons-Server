/*
Ratings and how they work:
-1: Detrimental
	  An ability that severely harms the user.
	ex. Defeatist, Slow Start
 0: Useless
	  An ability with no overall benefit in a singles battle.
	ex. Color Change, Plus
 1: Ineffective
	  An ability that has minimal effect or is only useful in niche situations.
	ex. Light Metal, Suction Cups
 2: Useful
	  An ability that can be generally useful.
	ex. Flame Body, Overcoat
 3: Effective
	  An ability with a strong effect on the user or foe.
	ex. Chlorophyll, Sturdy
 4: Very useful
	  One of the more popular abilities. It requires minimal support to be effective.
	ex. Adaptability, Magic Bounce
 5: Essential
	  The sort of ability that defines metagames.
	ex. Imposter, Shadow Tag
*/

export const Abilities: {[abilityid: string]: ModdedAbilityData} = {
	victorystar: {
		onAnyModifyAccuracyPriority: -1,
		onAnyModifyAccuracy(accuracy, target, source) {
			if (source.isAlly(this.effectState.target) && typeof accuracy === 'number') {
				return this.chainModify([5006, 4096]);
			}
		},
		flags: {},
		name: "Victory Star",
		rating: 2,
		num: 162,
	},
	protosynthesis: {
		onStart(pokemon) {
			this.singleEvent('WeatherChange', this.effect, this.effectState, pokemon);
		},
		onWeatherChange(pokemon) {
			// Protosynthesis is not affected by Utility Umbrella
			if (this.field.isWeather(['sunnyday', 'desolateland'])) {
				pokemon.addVolatile('protosynthesis');
			} else if (!pokemon.volatiles['protosynthesis']?.fromBooster && this.field.weather !== 'sunnyday') {
				// Protosynthesis will not deactivite if Sun is suppressed, hence the direct ID check (isWeather respects supression)
				pokemon.removeVolatile('protosynthesis');
			}
		},
		onEnd(pokemon) {
			delete pokemon.volatiles['protosynthesis'];
			this.add('-end', pokemon, 'Protosynthesis', '[silent]');
		},
		condition: {
			noCopy: true,
			onStart(pokemon, source, effect) {
				if (effect?.name === 'Booster Energy') {
					this.effectState.fromBooster = true;
					this.add('-activate', pokemon, 'ability: Protosynthesis', '[fromitem]');
				} else {
					this.add('-activate', pokemon, 'ability: Protosynthesis');
				}
				this.effectState.bestStat = pokemon.getBestStat(false, true);
				this.add('-start', pokemon, 'protosynthesis' + this.effectState.bestStat);
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, pokemon) {
				if (this.effectState.bestStat !== 'atk' || pokemon.ignoringAbility()) return;
				this.debug('Protosynthesis atk boost');
				return this.chainModify([5325, 4096]);
			},
			onModifyDefPriority: 6,
			onModifyDef(def, pokemon) {
				if (this.effectState.bestStat !== 'def' || pokemon.ignoringAbility()) return;
				this.debug('Protosynthesis def boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpAPriority: 5,
			onModifySpA(spa, pokemon) {
				if (this.effectState.bestStat !== 'spa' || pokemon.ignoringAbility()) return;
				this.debug('Protosynthesis spa boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpDPriority: 6,
			onModifySpD(spd, pokemon) {
				if (this.effectState.bestStat !== 'spd' || pokemon.ignoringAbility()) return;
				this.debug('Protosynthesis spd boost');
				return this.chainModify([5325, 4096]);
			},
			onModifySpe(spe, pokemon) {
				if (this.effectState.bestStat !== 'spe' || pokemon.ignoringAbility()) return;
				this.debug('Protosynthesis spe boost');
				return this.chainModify(1.5);
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Protosynthesis');
			},
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, notransform: 1},
		name: "Protosynthesis",
		rating: 3,
		num: 281,
	},
	starstruckveil: {
		shortDesc: "Cosmic moves become special, half damage from Fire & Dark-type attacks.",
		onModifyMove(move) {
			const cosmicMoves = [
				'sunsteelstrike',
				'dragonascent',
				'hyperspacefury',
				'aurorabeam',
				'fallingstar',
				'hyperspacehole',
				'meteorassault',
				'meteorbeam',
				'meteormash',
				'moonblast',
				'moongeistbeam',
				'rainbowroad',
				'spacialRend',
				'superstarsurge',
				'swift',
			];

			if (cosmicMoves.includes(move.id)) {
					move.category = 'Special';
			}
		},

		onSourceModifyDamage(damage, source, target, move) {
			if (move.type === 'Fire' || move.type === 'Dark') {
					return this.chainModify(0.5);
			}
		},
		name: "Starstruck Veil",
		rating: 3.5,
		num: -1,
	},
	benmode: {
	    onResidualOrder: 29,
		onResidual(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Ben' || pokemon.transformed) {
				return;
			}

			if (pokemon.hp <= pokemon.maxhp / 2 && pokemon.species.forme !== 'Ben-Mode') {
				this.add('-activate', pokemon, 'ability: Ben Mode');
				pokemon.formeChange('benben', this.effect, true);
			} else if (pokemon.hp > pokemon.maxhp / 2 && pokemon.species.forme === 'Ben-Mode') {
				pokemon.formeChange('Ben', this.effect, true);
			}
		},
		condition: {
			onStart(pokemon) {
				if (pokemon.species.id !== 'benben') {
					pokemon.formeChange('Ben-Mode');
				}
			},
			onEnd(pokemon) {
				if (pokemon.species.forme === 'Ben-Mode') {
					pokemon.formeChange('Ben');
				}
			},
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		name: "Ben Mode",
		shortDesc: "When under half HP, transforms into Ben-Ben.",
		rating: 5,
		num: -2,
	},
	harmfulmental: {
		shortDesc: "The user's attacks are powered up by 20%, but they take 10% recoil after attacking.",
		onModifyDamage(damage, source, target, move) {
			return this.chainModify([1200, 1000]);
		},
		onAfterMoveSecondarySelf(source, target, move) {
			if (source && source !== target && move && move.category !== 'Status' && !source.forceSwitchFlag) {
				this.damage(source.baseMaxhp / 10, source, source, this.dex.items.get('lifeorb'));
			}
		},
		name: "Harmful Mental",
		rating: 4,
		num: -3,
	},
	homecooking: {
		shortDesc: "This Pokémon restores 3% max HP at the end of every turn.",
		onResidualOrder: 5,
		onResidualSubOrder: 4,
		onResidual(pokemon) {
			this.heal(pokemon.baseMaxhp / 32);
		},
		name: "Home Cooking",
		rating: 4,
		num: -4,
	},
	anticipatedstrikes: {
		shortDesc: "This Pokemon's same-type attack bonus (STAB) is 2.1 instead of 1.5.",
		onModifySTAB(stab, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				if (stab === 2) {
					return 2.50;
				}
				return 2;
			}
		},
		name: "Anticipated Strikes",
		rating: 4,
		num: -5,
	},
	colorpulse: {
		shortDesc: "When this Pokemon is hit by an attack, it sets Psychic Terrain.",
		onDamagingHit(damage, target, source, move) {
			this.field.setTerrain('psychicterrain');
		},
		flags: {},
		name: "Color Pulse",
		rating: 2.5,
		num: -6,
	},
	serenity: {
		shortDesc: "This Pokemon’s Normal type moves become Psychic type and have 1.2x power.",
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && !noModifyType.includes(move.id) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Psychic';
				move.typeChangerBoosted = this.effect;
			}
		},
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([4915, 4096]);
		},
		flags: {},
		name: "Serenity",
		rating: 4,
		num: -7,
	},
	cageddemon: {
		shortDesc: "When hit by supereffective attack, user gets +2 Atk/SpA, Perish, and is trapped.",		
		onDamagingHit(damage, target, source, move) {
			if (target.volatiles['cageddemon']) return;
			if (target.getMoveHitData(move).typeMod > 0) {
				// Super effective hit
				this.boost({
					atk: 2,
					spa: 2,
					def: -2,
					spd: -2,
				}, target);

				target.addVolatile('cageddemon');
				target.addVolatile('perishsong');
			}
		},
		name: "Caged Demon",
		rating: 4,
		num: -8,
	},
	katieluck: {
		shortDesc: "peepnuts",
		onModifyMovePriority: -2,
		onModifyMove(move) {
			if (move.secondaries) {
				this.debug('doubling secondary chance');
				for (const secondary of move.secondaries) {
					if (secondary.chance) secondary.chance *= 2;
				}
			if (move.multihit && Array.isArray(move.multihit) && move.multihit.length) {
				move.multihit = move.multihit[1];
			}
			if (move.multiaccuracy) {
				delete move.multiaccuracy;
			}	
			}
			if (move.self?.chance) move.self.chance *= 2;
		},
		name: "Katie Luck",
		rating: 4,
		num: -10,
	},
	laserpressure: {
		shortDesc: "Decreases Atk and SpAtk of all opponents on the field by 20%.",
		onStart(pokemon) {
			if (this.suppressingAbility(pokemon)) return;
			this.add('-ability', pokemon, 'Laser Pressure');
		},
		onAnyModifyAtk(atk, target, source, move) {
			const abilityHolder = this.effectState.target;
			// Don't affect the Laser Pressure holder.
			if (target === abilityHolder) return;
			if (!move.pressuredAtk?.hasAbility('Laser Pressure')) {
				move.pressuredAtk = abilityHolder;
			}
			if (move.pressuredAtk !== abilityHolder) return;
			return this.chainModify(0.8);
		},
		onAnyModifySpA(spa, target, source, move) {
			const abilityHolder = this.effectState.target;
			// Don't affect the Laser Pressure holder.
			if (target === abilityHolder) return;
			if (!move.pressuredSpA?.hasAbility('Laser Pressure')) {
				move.pressuredSpA = abilityHolder;
			}
			if (move.pressuredSpA !== abilityHolder) return;
			return this.chainModify(0.8);
		},
		flags: {},
		name: "Laser Pressure",
		rating: 5,
		num: -11,
	},
	chargingego: {
		shortDesc: "Boosts the Pokemon's Atk, Sp.Atk and Accuracy by 2, reduces evasion by 1, the first time it KOs an opponent.",
		onSourceAfterFaint(length, target, source, effect) {
			if (!effect || effect.effectType !== 'Move') return;
			if (source.abilityState.activated) return;
			source.abilityState.activated = true;
			this.boost({
				atk: 2,
				spa: 2,
				accuracy: 2,
				evasion: -1,
			}, source);
			this.add('-ability', source, 'Charging Ego');
		},
		flags: {},
		name: "Charging Ego",
		rating: 4,
		num: -12,
	},
	solidarity: {
		shortDesc: "Raises the user's non-Speed stats by 5% for each Fairy-type Pokemon on the team.",
		onStart(pokemon) {
			let fairyCount = 0;
			for (const ally of pokemon.side.pokemon) {
				if (ally.hasType('Fairy')) {
					fairyCount++;
				}
			}
			pokemon.addVolatile('solidarity');
			pokemon.volatiles['solidarity'].fairyCount = fairyCount;
			this.add('-ability', pokemon, 'Solidarity');
			this.add('-message', `Solidarity: ${fairyCount}`);
		},
		onModifyMaxHp(maxhp, pokemon) {
			const count = pokemon.volatiles['solidarity']?.fairyCount || 0;
			return Math.floor(maxhp * (1 + count * 0.05));
		},
		onModifyAtk(atk, pokemon) {
			const count = pokemon.volatiles['solidarity']?.fairyCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifyDef(def, pokemon) {
			const count = pokemon.volatiles['solidarity']?.fairyCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifySpA(spa, pokemon) {
			const count = pokemon.volatiles['solidarity']?.fairyCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifySpD(spd, pokemon) {
			const count = pokemon.volatiles['solidarity']?.fairyCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		name: "Solidarity",
		rating: 4,
		num: -13,
	},
	dragonfucker: {
		shortDesc: "Raises the user's non-Speed stats by 5% for each Dragon-type Pokemon on the team.",
		onStart(pokemon) {
			let dragonCount = 0;
			for (const ally of pokemon.side.pokemon) {
				if (ally.hasType('Dragon')) {
					dragonCount++;
				}
			}
			pokemon.addVolatile('dragonfucker');
			pokemon.volatiles['dragonfucker'].dragonCount = dragonCount;
			this.add('-ability', pokemon, 'dragonfucker');
			this.add('-message', `Dragonfucker: ${dragonCount}`);
		},
		onModifyMaxHp(maxhp, pokemon) {
			const count = pokemon.volatiles['dragonfucker']?.dragonCount || 0;
			return Math.floor(maxhp * (1 + count * 0.05));
		},
		onModifyAtk(atk, pokemon) {
			const count = pokemon.volatiles['dragonfucker']?.dragonCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifyDef(def, pokemon) {
			const count = pokemon.volatiles['dragonfucker']?.dragonCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifySpA(spa, pokemon) {
			const count = pokemon.volatiles['dragonfucker']?.dragonCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		onModifySpD(spd, pokemon) {
			const count = pokemon.volatiles['dragonfucker']?.dragonCount || 0;
			return this.chainModify(1 + count * 0.05);
		},
		name: "Dragonfucker",
		rating: 4,
		num: -14,
	},
	todaysbrew: {
		// Multitype's type-changing itself is implemented in statuses.js
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		name: "Today's Brew",
		shortDesc: "User's secondary typing/forme changes based on Coffee held.",
		rating: 4,
		num: -15,
	},
	multifaceted: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Fighting') {
				this.debug('Multi-Faceted boost');
				return this.chainModify(1.5);
			}
			if (move.type === 'Psychic') {
				this.debug('Multi-Faceted boost');
				return this.chainModify(1.5);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Fighting') {
				this.debug('Multi-Faceted boost');
				return this.chainModify(1.5);
			}
			if (move.type === 'Psychic') {
				this.debug('Multi-Faceted boost');
				return this.chainModify(1.5);
			}
		},
		flags: {},
		name: "Multi-Faceted",
		shortDesc: "The user deals 50% more damage with Fighting and Psychic-type attacks.",
		rating: 3.5,
		num: -16,
	},
	yetdarker: {
		onStart(pokemon) {
			if (pokemon.m.guardBroken === undefined) {
				pokemon.m.guardBroken = false;
			}
			if (this.field.isWeather('roaring')) return;
			this.field.addPseudoWeather('darkness');
		},
		onSourceModifyDamage(damage, source, target, move) {
			if (!target.m.guardBroken) {
				return this.chainModify(0.75);
			}
		},
		onDamagingHit(damage, target, source, move) {
			const hitData = target.getMoveHitData(move);
			if (!target.m.guardBroken && hitData?.typeMod > 0) {
				target.m.guardBroken = true;
				this.add('-activate', target, 'ability: Yet Darker');
				this.add('-message', `${target.name} let its guard down!`);
			}
		},
		flags: {},
		name: "Yet Darker",
		shortDesc: "Sets Darkness (1.3x Dark damage) on entry, takes 3/4 damage until supereffective.",
		rating: 4,
		num: -17,
	},
	wecantaffordnottotry: {
        onPrepareHit(source, target, move) {
            if (this.randomChance(21, 100)) {
            move.multihit = 2;
            }
        },
        onSourceModifyAccuracyPriority: -1,
            onSourceModifyAccuracy(accuracy, target, source, move) {
                if (typeof accuracy === 'number') {
                    return this.chainModify([79, 100]);
                }
        },
        flags: {},
        name: "We can't afford not to try!",
		shortDesc: "User has a 21% chance to attack again on hit, accuracy multiplied by 0.79x.",
        rating: 4.5,
        num: -18,
    },
	ladysironwill: {
		onCheckShow(pokemon) {
				// This is complicated
				// For the most part, in-game, it's obvious whether or not Natural Cure activated,
				// since you can see how many of your opponent's pokemon are statused.
				// The only ambiguous situation happens in Doubles/Triples, where multiple pokemon
				// that could have Natural Cure switch out, but only some of them get cured.
				if (pokemon.side.active.length === 1) return;
				if (pokemon.showCure === true || pokemon.showCure === false) return;
	
				const cureList = [];
				let noCureCount = 0;
				for (const curPoke of pokemon.side.active) {
					// pokemon not statused
					if (!curPoke?.status) {
						// this.add('-message', "" + curPoke + " skipped: not statused or doesn't exist");
						continue;
					}
					if (curPoke.showCure) {
						// this.add('-message', "" + curPoke + " skipped: Natural Cure already known");
						continue;
					}
					const species = curPoke.species;
					// pokemon can't get Natural Cure
					if (!Object.values(species.abilities).includes("Lady's Iron Will")) {
						// this.add('-message', "" + curPoke + " skipped: no Natural Cure");
						continue;
					}
					// pokemon's ability is known to be Natural Cure
					if (!species.abilities['1'] && !species.abilities['H']) {
						// this.add('-message', "" + curPoke + " skipped: only one ability");
						continue;
					}
					// pokemon isn't switching this turn
					if (curPoke !== pokemon && !this.queue.willSwitch(curPoke)) {
						// this.add('-message', "" + curPoke + " skipped: not switching");
						continue;
					}
	
					if (curPoke.hasAbility('ladysironwill')) {
						// this.add('-message', "" + curPoke + " confirmed: could be Natural Cure (and is)");
						cureList.push(curPoke);
					} else {
						// this.add('-message', "" + curPoke + " confirmed: could be Natural Cure (but isn't)");
						noCureCount++;
					}
				}
	
				if (!cureList.length || !noCureCount) {
					// It's possible to know what pokemon were cured
					for (const pkmn of cureList) {
						pkmn.showCure = true;
					}
				} else {
					// It's not possible to know what pokemon were cured
	
					// Unlike a -hint, this is real information that battlers need, so we use a -message
					this.add('-message', "(" + cureList.length + " of " + pokemon.side.name + "'s pokemon " + (cureList.length === 1 ? "was" : "were") + " cured by Lady's Iron Will.)");
	
					for (const pkmn of cureList) {
						pkmn.showCure = false;
					}
				}
			},
			onSwitchOut(pokemon) {
				pokemon.heal(pokemon.baseMaxhp / 3);
				if (!pokemon.status) return;
	
				// if pokemon.showCure is undefined, it was skipped because its ability
				// is known
				if (pokemon.showCure === undefined) pokemon.showCure = true;
	
				if (pokemon.showCure) this.add('-curestatus', pokemon, pokemon.status, "[from] ability: Lady's Iron Will");
				pokemon.clearStatus();
	
				// only reset .showCure if it's false
				// (once you know a Pokemon has Natural Cure, its cures are always known)
				if (!pokemon.showCure) pokemon.showCure = undefined;
			},
		flags: {},
		name: "Lady's Iron Will",
		shortDesc: "Restores 33% max HP and status on switch out. Double damage from Electric.",
		rating: 4.5,
		num: -19,
		},
	shardofeuthymia: {
		onStart(source) {
			source.side.foe.addSideCondition('balefulomen', source, this.effect);
		},
		flags: {},
		name: "Shard of Euthymia",
		shortDesc: "On entry, applies Baleful Omen to the enemy field for 5 turns.",
		rating: 4,
		num: -20,
	},
	lifefibersyncronize: {
		
	onDamagingHit(damage, target, source, move) {
		// Already transformed.
		if (target.species.id !== 'ryuko') return;
		// Ignore Status moves.
		if (move.category === 'Status') return;
		if (!target.formeChange('Ryuko-Syncronized', this.effect, true)) return;
		this.add('c', 'Ryuko', 'Life Fiber Syncronize, Kamui Senketsu!');
	},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		name: "Life Fiber Syncronize",
		shortDesc: "Transforms Ryuko into Ryuko-Syncronized after being hit.",
		rating: 5,
		num: -21,
	},
	devilsknife: {
		onStart(pokemon) {
			const quotes = [
				"I CAN DO ANYTHING",
				"UEE HEE HEE!",
				"CHAOS, CHAOS!",
				"METAMORPHOSIS!",
				"THE TRUE AND NEO CHAOS!",
				"BYE-BYE!",
			];
			this.add('c', 'Jevil', quotes[this.random(quotes.length)]);
		},
		onModifyMove(move) {
				if (move.id === 'rudebuster') {
					move.basePower = 150;
				}

				if (move.type === 'Dragon' && move.accuracy !== true) {
					move.accuracy = 100;
				}
			},
		name: "DevilsKnife",
		shortDesc: "Boosts Rude Buster's power by 50%. Dragon type attacks have 100% accuracy.",
		rating: 3.5,
		num: -22,
	},
    smashrage: {
		onDamage(damage, target, source, effect) {
			if (
				effect.effectType === "Move" &&
				!effect.multihit &&
				(!effect.negateSecondary && !(effect.hasSheerForce && source.hasAbility('sheerforce')))
			) {
				this.effectState.checkedRage = false;
			} else {
				this.effectState.checkedRage = true;
			}
		},
			onAfterMoveSecondary(target, source, move) {
				this.effectState.checkedRage = true;
				if (!source || source === target || !target.hp || !move.totalDamage) return;
				const lastAttackedBy = target.getLastAttackedBy();
				if (!lastAttackedBy) return;
				const damage = move.multihit && !move.smartTarget ? move.totalDamage : lastAttackedBy.damage;
				if (target.hp <= target.maxhp / 2.85 && target.hp + damage > target.maxhp / 2.85) {
					if (!target.volatiles.smashrage) {
						target.addVolatile('smashrage');
					};
				}
			},
		name: "Smash Rage",
		shortDesc: "When <35% HP, next physical +20% power & 50% drain.",
		rating: 4,
		num: -23,
	},
	partialbodyintangibility: {
		onModifyMovePriority: -5,
		onModifyMove(move) {
			if (!move.ignoreImmunity) move.ignoreImmunity = {};
			if (move.ignoreImmunity !== true) {
				move.ignoreImmunity['Fighting'] = true;
				move.ignoreImmunity['Normal'] = true;
				delete move.flags['contact'];
			}
		},
		name: "Partial Body Intangibility",
		shortDesc: "Normal and Fighting can hit Ghosts, no moves make contact.",
		rating: 4,
		num: -24,
	},
	ctedistributor: {
		onDamage(damage, target, source, effect) {
			if (
				effect.effectType === "Move" &&
				!effect.multihit &&
				(!effect.negateSecondary && !(effect.hasSheerForce && source.hasAbility('sheerforce')))
			) {
				this.effectState.checkedCTE = false;
			} else {
				this.effectState.checkedCTE = true;
			}
		},
		onAfterMoveSecondary(target, source, move) {
			this.effectState.checkedCTE = true;
			if (!source || source === target || !target.hp || !move.totalDamage) return;
			const lastAttackedBy = target.getLastAttackedBy();
			if (!lastAttackedBy) return;
			const damage = move.multihit && !move.smartTarget ? move.totalDamage : lastAttackedBy.damage;
			if (target.hp <= target.maxhp / 4 && target.hp + damage > target.maxhp / 4) {
				this.boost({atk: -1, spa: -1,}, source);
			}
		},
		name: "CTE Distributor",
		shortDesc: "When the user reaches 25% HP or less, lowers opponent's Atk and SpA by 1.",
		rating: 3.5,
		num: -25,
	},
	darkestdark: {
		onStart(pokemon) {
			if (pokemon.m.guardBroken === undefined) {
				pokemon.m.guardBroken = false;
			}
			this.field.addPseudoWeather('roaring');
		},
		onModifyAtkPriority: 5,
		onSourceModifyDamage(damage, source, target, move) {
			if (!target.m.guardBroken) {
				return this.chainModify(0.5);
			}
		},
		onDamagingHit(damage, target, source, move) {
			const hitData = target.getMoveHitData(move);
			if (!target.m.guardBroken && hitData?.typeMod > 0) {
				target.m.guardBroken = true;
				this.add('-activate', target, 'ability: Darkest Dark');
				this.add('-message', `${target.name} let its guard down!`);
			}
		},
		flags: {},
		name: "Darkest Dark",
		shortDesc: "Sets Darkness (1.5x Dark damage) on entry, takes 1/2 damage until supereffective.",
		rating: 4,
		num: -26,
	},
	divisiveresourcefulness: {
		onStart(pokemon) {
        this.add('-ability', pokemon, 'Divisive Resourcefulness');
    	},
		onFoeTryHeal(damage, target, source, effect) {
			const holder = this.effectState.target;

			// Allow healing at 25% HP or below.
			if (target.hp <= target.maxhp / 4) return;

			this.add('-ability', holder, 'Divisive Resourcefulness');
			return 0;
		},
		onFoeTryMove(pokemon, target, move) {
			const healingMoves = [
				'recover', 'roost', 'slackoff', 'softboiled',
				'milkdrink', 'morningsun', 'synthesis',
				'moonlight', 'shoreup', 'healorder',
				'lifedew', 'strengthsap', 'rest',
				'healpulse', 'pollenpuff',
				'healingwish', 'lunarblessing', 'wish', 'herbalremedy', 'painsplit', 'nextonesonme', 'anxietypills', 'deepbreath', 'pretzeldog', 'okheal', 'betterheal'
			];
			
			if (!healingMoves.includes(move.id)) return;

			if (pokemon.hp <= pokemon.maxhp / 4) return;

			this.add('-ability', this.effectState.target, 'Divisive Resourcefulness');
			this.add('-fail', pokemon);
			return null;
		},
		name: "Divisive Resourcefulness",
		shortDesc: "Opponents above 25% HP cannot restore HP.",
		rating: 4,
		num: -27,
	},
	animamaster: {
    onBasePower(basePower, attacker, defender, move) {
        if (move.type === 'Fire' || move.type === 'Electric') {
            return this.chainModify(1.5);
        }
    },
    onModifyMove(move) {
        if (
            move.category === 'Status' &&
            (move.type === 'Fire' ||
             move.type === 'Electric' ||
             move.type === 'Flying')
        ) {
            move.accuracy = true;
        }
    },
	name: "Anima Master",
    shortDesc: "Fire/Electric attacks boost 1.5x. Fire, Electric, and Flying status moves never miss.",
	rating: 4,
	num: -28,
	},

	strengthenmeshadowdragons: {
    
		onStart(pokemon) {
			this.effectState.used = false;
		},

		onUpdate(pokemon) {
			if (this.effectState.used) return;
			if (pokemon.hp && pokemon.hp <= pokemon.maxhp / 2) {
				this.effectState.used = true;

				this.add('-ability', pokemon, 'Strengthen me, Shadow Dragons');

				this.heal(pokemon.baseMaxhp);
				this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1}, pokemon);
			}
		},
	name: "Strengthen me, Shadow Dragons!",
    shortDesc: "Once per battle, at 1/2 HP or less, restores full HP and raises all stats by 1.",
	rating: 5,
	num: -29,
	},
	endofdormancy: {
		 onModifyAtk(atk, pokemon) {
        return this.chainModify(1 + Math.min(this.turn, 100) * 0.02);
		},
		onModifyDef(def, pokemon) {
			return this.chainModify(1 + Math.min(this.turn, 100) * 0.02);
		},
		onModifySpA(spa, pokemon) {
			return this.chainModify(1 + Math.min(this.turn, 100) * 0.02);
		},
		onModifySpD(spd, pokemon) {
			return this.chainModify(1 + Math.min(this.turn, 100) * 0.02);
		},
		onModifySpe(spe, pokemon) {
			return this.chainModify(1 + Math.min(this.turn, 100) * 0.02);
		},
	name: "End of Dormancy",
	shortDesc: "This Pokemon's stats are boosted by 2% each turn, up to turn 100.",
	rating: 5,
	num: -30,
	},
	lifefiberinfusion: {
		onModifyDamage(damage, source, target, move) {
			this.add('-activate', source, 'ability: Life Fiber Infusion');
			if (move && target.getMoveHitData(move).typeMod > 0) {
				return this.chainModify([11, 10]);
			}
		},
		name: "Life Fiber Infusion",
		shortDesc: "The user's supereffective attacks do 10% more damage.",
		rating: 2.5,
		num: -31,
	},
	quicksuperjump: {
    onSwitchOut(pokemon) {
        if (pokemon.hp >= pokemon.maxhp / 2) return;
        if (pokemon.abilityState.activated) return;

        pokemon.abilityState.activated = true;
        this.add('-ability', pokemon, 'Quick Super Jump');

        this.heal(Math.floor(pokemon.maxhp / 2), pokemon);
    },
	name: "Quick Super Jump",
    shortDesc: "Once per battle, when switched out if below 50% HP, heal 50% HP and cure status.",
	rating: 2.5,
	num: -31,	
	},
	mydesign: {
	onModifyMove(move) {
        if (
            move.category === 'Status' &&
            (move.type === 'Poison')
        ) {
            move.accuracy = true;
        }
    },

	flags: {breakable: 1},
	name: "My Design",
	shortDesc: "Can poison Poison and Steel-types. Poison-type status moves never miss.",
	rating: 4,
	num: -32,
},

	thisisnotaweapon: {
    onSourceDamagingHit(damage, target, source, move) {
        if (!damage || !move) return;

        const hitData = target.getMoveHitData(move);

        if (!hitData || hitData.typeMod <= 0) return;

        for (const moveSlot of target.moveSlots) {
            if (moveSlot.pp > 0) {
                moveSlot.pp--;
            }
        }

        this.add('-ability', source, 'This is not a weapon.');
    },
	flags: {breakable: 1},
	name: "This is not a weapon.",
    shortDesc: "When landing a supereffective move, reduce all of the target's PP by 1.",
	rating: 4,
	num: -33,	
	},
	
	youridol: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender) {
			if (!defender.activeTurns) {
				this.debug('Stakeout boost');
				return this.chainModify(1.25);
			}
		},

		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender) {
			if (!defender.activeTurns) {
				this.debug('Stakeout boost');
				return this.chainModify(1.25);
			}
		},
		onAnyInvulnerability(target, source, move) {
        if (move && source === this.effectState.target) return 0;
    	},

   	onAnyAccuracy(accuracy, target, source, move) {
        if (move && source === this.effectState.target) {
            return true;
        }
        return accuracy;
    	},
		
		flags: {breakable: 1},
		name: "Your Idol",
		shortDesc: "User's attacks can't miss. If the opponent switches, +25% damage.",
		rating: 4,
		num: -34,
	},

	tokilldracula: {
    onSourceModifyAtkPriority: 6,
		onSourceModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Dark' || move.type === 'Ghost') {
				this.debug('Dracula Weakened');
				return this.chainModify(0.5);
			}
		},
		onSourceModifySpAPriority: 5,
		onSourceModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Dark' || move.type === 'Ghost') {
				this.debug('Dracula Weakened');
				return this.chainModify(0.5);
			}
		},

	flags: {breakable: 1},
	name: "To Kill Dracula",
    shortDesc: "Takes half damage from Ghost and Dark-type attacks.",
	rating: 4,
	num: -35,	
	},

	backdash: {
		onAfterMove(source, target, move) {
			if (
				move.category !== 'Status' &&
				source.hp > 0 &&
				source.isActive &&
				this.canSwitch(source.side) &&
				!source.volatiles['commanded']
			) {
				source.switchFlag = move.id;
			}
		},

		flags: {breakable: 1},
		name: "Backdash",
		shortDesc: "The user switches out after attacking.",
		rating: 4,
		num: -36,
	},
	
	fadedglory: {
	onStart(pokemon) {
		pokemon.abilityState.choiceLock = "";
	},
	onBeforeMove(pokemon, target, move) {
			if (move.isZOrMaxPowered || move.id === 'struggle') return;
			if (pokemon.abilityState.choiceLock && pokemon.abilityState.choiceLock !== move.id) {
				// Fails unless ability is being ignored (these events will not run), no PP lost.
				this.addMove('move', pokemon, move.name);
				this.attrLastMove('[still]');
				this.debug("Disabled by Gorilla Tactics");
				this.add('-fail', pokemon);
				return false;
			}
		},
		onModifyMove(move, pokemon) {
			if (pokemon.abilityState.choiceLock || move.isZOrMaxPowered || move.id === 'struggle') return;
			pokemon.abilityState.choiceLock = move.id;
		},
   onBasePower(basePower, attacker, defender, move) {
        if (move.type === 'Fire') {
            return this.chainModify(1.5);
        }
    },
	onSourceModifyDamage(damage, source, target, move) {
			if (target.getMoveHitData(move).typeMod > 0) {
				this.debug('Faded Glory damage decrease');
				return this.chainModify(0.75);
			}
		},
	onUpdate(pokemon) {
			if (pokemon.status === 'brn') {
				this.add('-activate', pokemon, 'ability: Faded Glory');
				pokemon.cureStatus();
			}
		},
	onSetStatus(status, target, source, effect) {
			if (status.id !== 'brn') return;
			if ((effect as Move)?.status) {
				this.add('-immune', target, '[from] ability: Faded Glory');
			}
			return false;
		},
	onDisableMove(pokemon) {
			if (!pokemon.abilityState.choiceLock) return;
			if (pokemon.volatiles['dynamax']) return;
			for (const moveSlot of pokemon.moveSlots) {
				if (moveSlot.id !== pokemon.abilityState.choiceLock) {
					pokemon.disableMove(moveSlot.id, false, this.effectState.sourceEffect);
				}
			}
		},
	onEnd(pokemon) {
		pokemon.abilityState.choiceLock = "";
	},
	name: "Faded Glory",
   shortDesc: "Reduces SE by 25%, boosts Fire by 50%, burn immune. Can only use first move.",
	rating: 5,
	num: -37,
	},
	fragiledream: {
		onSourceBasePowerPriority: 17,
		onSourceBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Poison') {
				return this.chainModify(2);
			}
		},
		onDamage(damage, target, source, effect) {
			if (['brn', 'psn', 'tox'].includes(effect.id)) {
				return damage * 2;
			}
		},
		onSourceModifyDamage(damage, source, target, move) {
			if (target.hp >= target.maxhp) {
				this.debug('Heh, get a chance!');
				return this.chainModify(0.5);
			}
		},
		onDamagingHit(damage, target, source, effect) {
			if (
			target.species.id !== 'flowery' ||
			target.hp <= 0 ||
			target.hp * 2 >= target.maxhp ||
			target.m.omegaTransformed
			) {
			return;
			}

			this.add('c', 'Flowery', 'With your powers combined... Omega Flowery!');

			target.m.omegaTransformed = true;

			target.formeChange(
			'Flowery-Omega',
			this.effect,
			true
			);
		},
		onUpdate(pokemon) {
			if (
				pokemon.species.id === 'floweryomega' &&
				pokemon.hp * 2 > pokemon.maxhp &&
				pokemon.m.omegaTransformed
			) {
				pokemon.m.omegaTransformed = false;

				pokemon.formeChange(
					'Flowery',
					this.effect,
					true
				);
				this.add('c', 'Flowery', 'What a predictable creature! I have no need for this form anymore!');
			}
		},
		//hazard ignoring handled in battle-actions.ts
		flags: {breakable: 1},
		name: "Fragile Dream",
		shortDesc: "I'm your dad's best friend! Wait, fragile?",
		rating: 4,
		num: -38,
	},
	flowergarden: {
		onStart(source) {
			this.field.setTerrain('grassyterrain');
		},
		onModifyDef(def, pokemon) {
			if (pokemon.isGrounded() && this.field.isTerrain('grassyterrain')) {
				return this.chainModify(1.2);
			}
		},
		onModifySpD(spd, pokemon) {
			if (pokemon.isGrounded() && this.field.isTerrain('grassyterrain')) {
				return this.chainModify(1.2);
			}
		},
		flags: {breakable: 1},
		name: "Flower Garden",
		shortDesc: "Sets Grassy Terrain & boosts Def/SpD by 20% in Grassy Terrain.",
		rating: 4,
		num: -39,
	},
	thetruth: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Steel') {
				this.debug('Steelworker boost');
				return this.chainModify(1.5);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Steel') {
				this.debug('Steelworker boost');
				return this.chainModify(1.5);
			}
		},
		onStart(pokemon) {
			for (const target of pokemon.foes()) {
				this.boost({ def: -1, spd: -1 }, target, pokemon);
			}
		},
		flags: {breakable: 1},
		name: "The Truth",
		shortDesc: "Lowers foe Def/SpD by 1 on entry. 50% boost to Steel-type attacks.",
		rating: 4,
		num: -39,
	},
	harhaliwisdom: {
		onModifyDamage(damage, source, target, move) {
			this.add('-activate', source, 'ability: Har Hali Wisdom');
			if (move && target.getMoveHitData(move).typeMod > 0) {
				return this.chainModify([5120 , 4096]);
			}
		},
		flags: {breakable: 1},
		name: "Har Hali Wisdom",
		shortDesc: "Super effective attacks deal 25% more damage.",
		rating: 4,
		num: -40,
	},
	retaliatoryblow: {
		onDamagingHit(damage, target, source, move) {
			target.addVolatile('retaliatoryblow');
		},
		flags: {breakable: 1},
		name: "Retaliatory Blow",
		shortDesc: "If attacked first, the user's attacks do 30% more damage.",
		rating: 4,
		num: -41,
	},
	advantage: {
		onResidual(pokemon) {
			for (const target of pokemon.side.foe.active) {
				if (!target || !target.hp) continue;

				if (['brn', 'psn', 'tox'].includes(target.status)) {
					const damage = target.status === 'tox'
						? target.getStatusState().toxicStage * Math.floor(target.maxhp / 16)
						: Math.floor(target.maxhp / (target.status === 'brn' ? 16 : 8));
					
					this.damage(damage, target, pokemon, this.effect);
				}
			}
		},
		flags: {breakable: 1},
		name: "Advantage",
		shortDesc: "Foes take double damage from status ailments.",
		rating: 4,
		num: -42,
	},
	variableweaponssystem: {
    onPrepareHit(source, target, move) {
        if (move.hasBounced || move.flags['futuremove'] ||
            move.sourceEffect === 'snatch' || move.callsMove) return;
        const type = move.type;
        if (type && type !== '???' && source.getTypes().join() !== type) {
            if (!source.setType(type)) return;
            // Save the type permanently for this battle
            source.m.variableweaponssystemType = type;
            this.add('-start', source, 'typechange', type,
                '[from] ability: Variable Weapons System');
        }
    },
    onSwitchIn(pokemon) {
        // Restore the last Protean type after switching back in
        const type = pokemon.m.variableweaponssystemType;
        if (type) {
            pokemon.setType(type);
            this.add('-start', pokemon, 'typechange', type, '[silent]');
        }
    },
    name: "Variable Weapons System",
    shortDesc: "Changes type to match the move selected, and doesn't reset after switching.",
    rating: 4,
    num: -43,
},
	rosesthorns: {
		// airborneness implemented in sim/pokemon.js:Pokemon#isGrounded
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target)) {
				if (this.randomChance(3, 10)) {
					source.trySetStatus('psn', target);
				}
			}
		},
		name: "Rose's Thorns",
		shortDesc: "The user is airborne. When hit by a contact move, 30% chance to poison attacker.",
		rating: 4,
		num: -44,
	},
	savageblow: {
		// airborneness implemented in sim/pokemon.js:Pokemon#isGrounded
		onSourceFaint(target, source, effect) {
            if (source === this.effectState.target) {
				this.add('-activate', source, 'ability: Savage Blow');
                source.side.foe.addSideCondition('savageblow');
            }
        },
		name: "Savage Blow",
		shortDesc: "The user is airborne. After a KO, the incoming Pokemon loses 15% max HP.",
		rating: 4,
		num: -45,
	},
	masterstactics: {
		name: "Master's Tactics",
		shortDesc: "Sets Atk to SpA (invest in SpA). 50% boost to Electric/Fire/Flying/Dark/Steel attacks.",
		onStart(pokemon) {
        this.add('-ability', pokemon, "Master's Tactics");
    	},
		onModifyAtk(atk, pokemon) {
        return pokemon.calculateStat('spa', pokemon.boosts.atk);
		},
		onBasePower(basePower, attacker, defender, move) {
			if (['Electric', 'Fire', 'Flying', 'Dark', 'Steel'].includes(move.type)) {
				return this.chainModify(1.5);
			}
		},
		rating: 4,
		num: -46,
	},
	rallyspectrum: {
		name: "Rally Spectrum",
		shortDesc: "On entry until user faints: your Pokemon deal 5% more damage and take 5% less.",
		onStart(pokemon) {
			pokemon.side.addSideCondition('rallyspectrum', pokemon);
		},
		onFaint(pokemon) {
			const state = pokemon.side.sideConditions.rallyspectrum;
			if (state?.source === pokemon) {
				pokemon.side.removeSideCondition('rallyspectrum');
			}
		},
		rating: 4,
		num: -47,
	},
	superserenegrace: {
		name: "Super Serene Grace",
		shortDesc: "It's so serene.",
		onModifyMovePriority: -2,
		onModifyMove(move) {
			if (move.secondaries) {
				this.debug('doubling secondary chance');
				for (const secondary of move.secondaries) {
					if (secondary.chance) secondary.chance *= 10000;
				}
			}
			if (move.self?.chance) move.self.chance *= 10000;
		},
		rating: 67,
		num: -47676767,
	},
};
