const workout = {
    name: "Жим лёжа",
    sets: 3,
    reps: 10,
    muscle: { main: "грудь", extra: ["трицепс", "плечи"] }
}
const {name, sets, reps} = workout

console.log(workouts.map(({name, sets, reps}) => `${name}: ${sets} x ${reps}`))