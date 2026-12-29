// Where a visitor stepped out of the 3D tour. Shared between tabs, and forgotten after an hour.
const key = 'ride-left', hour = 36e5
export const leaveAt = (id, name) => { try { localStorage.setItem(key, JSON.stringify({ id, name, when: Date.now() })) } catch { /* private mode */ } }
export const endRide = () => { try { localStorage.removeItem(key) } catch { /* private mode */ } }
export const leftAt = () => { try { const r = JSON.parse(localStorage.getItem(key)); return r && Date.now() - r.when < hour ? r : null } catch { return null } }
