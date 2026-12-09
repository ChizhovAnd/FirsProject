const workout = {
    name: "Жим лёжа",
    sets: 3,
    reps: 10,
    muscle: { main: "грудь", extra: ["трицепс", "плечи"] }
}
const {name, sets, reps} = workout

console.log(`${name}: ${sets} x ${reps}`)

const { muscle.main , muscle.extra[1]} = workout
