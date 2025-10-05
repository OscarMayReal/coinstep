export const items = {
    trap: {
        name: "Trap",
        description: "Steal coins from another player",
        extendedDescription: "Steal coins from another player. if they have a shield, they will not lose any coins.",
        price: 10,
        icon: "alert",
        coverImage: require("@/assets/illustrations/trap.png")
    },
    shield: {
        name: "Shield",
        description: "Protect yourself from other players traps",
        extendedDescription: "Protect yourself from other players traps. If you get hit by a trap, you will not lose any coins.",
        price: 15,
        icon: "shield",
        coverImage: require("@/assets/illustrations/shield.png")
    }
}