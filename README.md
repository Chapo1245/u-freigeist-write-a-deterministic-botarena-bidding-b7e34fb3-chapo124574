# Deterministic BotArena bidding strategy

![make.fun competition](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)
![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Chapo1245/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3-chapo124574/rank.svg)
![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Chapo1245/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3-chapo124574/reward.svg)

Entry for the make.fun competition
[Write a deterministic BotArena bidding strategy](https://make.fun/c/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

The strategy bids the smallest amount that can legally win each order:
delivery costs 3 points per capacity unit, so it bids `3*size + 1` whenever
that fits under the price ceiling and the remaining capacity covers the
order, and passes otherwise. It is a pure function of each input line, so
repeated runs are byte-identical.
