const GameList = [{Name:"MineCraft",Owner:"Mojang (Microsoft)",Year:"2011"},{Name:"Roblox",Owner:"David Baszucki",Year:"2006"}] 

class display{
    static addGames(storeGame) {
        const game = document.getElementById("Glist")
        const row = document.createElement("tr")
        row.innerHTML = "<td>"+ storeGame.Name + "</td>" + "<td>"+ storeGame.Owner + "</td>" + "<td>"+ storeGame.Year + "</td>"
        game.appendChild(row)
    }

    static moveGames() {
        GameList.forEach(storeGame => display.addGames(storeGame))
    }
}

class StrutureGame{
    constructor(Name,Owner,Year) {
        this.Name = Name
        this.Owner = Owner
        this.Year = Year
    }
}

document.getElementById("Add").addEventListener("click",function(){
    const Name = document.getElementById("name").value
    const Owner = document.getElementById("owner").value
    const Year = document.getElementById("year").value
    if (Name && Owner && Year) {
        const details = new StrutureGame(Name,Owner,Year)
        const exist = GameList.some(
            m => m.Name == Name &&
            m.Owner == Owner &&
            m.Year == Year
        )
        if (!exist) {
            GameList.push(details)
            const game = document.getElementById("Glist")
            game.innerHTML = ""
            display.moveGames()
        }
    }

    document.getElementById("name").value = ""
    document.getElementById("owner").value = ""
    document.getElementById("year").value = ""

})

display.moveGames()