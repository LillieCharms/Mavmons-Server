export const Conditions: import('../sim/dex-conditions').ConditionDataTable = {
	darkness: {
		name: 'Darkness',
		duration: 5,
		onFieldStart(field, source) {
			this.add('-fieldstart', 'Darkness');
			this.add('-message', 'Darkness engulfs the field!');
		},
		onFieldResidualOrder: 27,
		onFieldResidualSubOrder: 8,
		onFieldEnd() {
			this.add('-fieldend', 'Darkness');
			this.add('-message', 'The darkness fades.');
		},
		onBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Dark') {
				return this.chainModify(1.3);
			}
		},
	},
	darkness2: {
		name: 'Interesting Darkness',
		duration: 8,
		onFieldStart(field, source) {
			this.add('-fieldstart', 'Interesting Darkness');
			this.add('-message', 'Darkness engulfs the field!');
		},
		onFieldResidualOrder: 27,
		onFieldResidualSubOrder: 8,
		onFieldEnd() {
			this.add('-fieldend', 'Interesting Darkness');
			this.add('-message', 'The darkness fades.');
		},
		onBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Dark') {
				return this.chainModify(1.3);
			}
		},
	},
	roaring: {
		name: 'Roaring',
		duration: 5,
		onFieldStart(field, source) {
			this.add('-fieldstart', 'Roaring');
			this.add('-message', 'The Roaring engulfs the field!');
		},
		onFieldResidualOrder: 27,
		onFieldResidualSubOrder: 8,
		onFieldEnd() {
			this.add('-fieldend', 'Roaring');
			this.add('-message', 'The Roaring fades.');
		},
		onBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Dark') {
				return this.chainModify(1.5);
			}
		},
	},
	balefulomen: {
        name: "Baleful Omen",
        duration: 5,
        onSideStart(field, source) {
            this.effectState.source = source;
    		this.effectState.sourceSide = source.side;
            this.add('-fieldstart', 'Baleful Omen', '[from] ability: Shard of Euthymia');
			this.add('-message', 'Thunder crackles through intense winds!');
			
        },

        onResidualOrder: 27,
        onResidualSubOrder: 9,
        onSideResidual(side) {
        for (const pokemon of side.active) {
            if (!pokemon || pokemon.fainted) continue;
            const modifier =
                !pokemon.runImmunity('Electric') ||
                pokemon.runEffectiveness('Electric') < 0
                    ? 24
                    : 16;
            this.damage(pokemon.baseMaxhp / modifier, pokemon);
        }
    },
		onFieldEnd() {
			this.add('-fieldend', 'Baleful Omen');
			this.add('-message', 'The lightning fades.');
		},
    },
	smashrage: {
		name: "Smash Rage",
		onStart(pokemon) {
			this.add('-start', pokemon, 'Smash Rage');
		},
		onResidual(pokemon) {
			if (pokemon.hp / pokemon.maxhp > 0.35) {
				pokemon.removeVolatile('smashrage');
			}
		},
		onEnd(pokemon) {
			this.add('-end', pokemon, 'Smash Rage');
		},
		onModifyDamage(damage, source, target, move) {
			if (move.category !== 'Physical') return;

			return this.chainModify(1.2);
		},
		onModifyMove(move, pokemon) {
			if (move.category !== 'Physical') return;
			// Smash Rage's 50% drain overwrites other drain values.
			move.drain = [1, 2];
		},
	},
	cheezesports: {
    	name: "Signed by CheezEsports",
		onStart(pokemon) {
			this.add(
				"-start",
				pokemon,
				"CheezEsports"
			);
		},
		onSwitchOut(pokemon) {
			pokemon.removeVolatile("cheezesports");
		},
		onEnd(pokemon) {
			this.add(
				"-end",
				pokemon,
				"CheezEsports"
			);
		},
	},
	cageddemon: {
		name: "Caged Demon",
		onTrapPokemon(pokemon) {
				pokemon.tryTrap();
			},
	},
	killerwail51: {
	name: "Killer Wail 5.1",
	duration: 3,
		onStart(pokemon, source) {
			this.add('-start', pokemon, 'move: Killer Wail 5.1', '[of] ' + source);
		},
		onResidualOrder: 14,
		onResidual(pokemon) {
			const source = this.effectState.source;
			this.boost(
				{def: -1, spd: -1},
				pokemon,
				source,
				this.dex.getActiveMove('Killer Wail 5.1')
			);
		},
		onEnd(target) {
			this.add('-end', target, 'move: Killer Wail 5.1');
		},
	},
	solidarity: {
		name: "Solidarity",
		onStart(pokemon) {
			const fairyCount = pokemon.volatiles['solidarity'].fairyCount;
			this.add('-start', pokemon, 'Solidarity', `[${fairyCount}]`);
		},
	},
	//wavebreaker: {
    //duration: 3,
    //onStart(side) {
    //    this.add('-sidestart', side, 'Wavebreaker');
    //},
    //onSwitchIn(pokemon) {
    //    if (!pokemon.isGrounded()) return;
    //    this.damage(pokemon.baseMaxhp / 8, pokemon);
    //    this.boost({
    //        evasion: -2,
    //    }, pokemon);
    //},
    //onEnd(side) {
    //    this.add('-sideend', side, 'Wavebreaker');
    //},
	//},
	retaliatoryblow: {
        name: "Retaliatory Blow",

        onBasePower(basePower, attacker, defender, move) {
            if (attacker.hasAbility('retaliatoryblow')) {
                return this.chainModify(1.3);
            }
        },

        onResidualOrder: 1,
        onResidual() {
            this.effectState.target.removeVolatile('retaliatoryblow');
        },
    },
	savageblow: {
        name: "Savage Blow",

        onSwitchIn(pokemon) {
            if (pokemon.side !== this.effectState.target.side) {
                this.damage(pokemon.maxhp * 0.15, pokemon);
                pokemon.side.foe.removeSideCondition('savageblow');
            }
        },
    },
};