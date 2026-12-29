// Where a visitor stepped out of the 3D tour, kept for this browser tab only
const key = 'ride-left'
export const leaveAt = (id, name) => { try { sessionStorage.setItem(key, JSON.stringify({ id, name })) } catch { /* private mode */ } }
export const endRide = () => { try { sessionStorage.removeItem(key) } catch { /* private mode */ } }
export const leftAt = () => { try { return JSON.parse(sessionStorage.getItem(key)) } catch { return null } }
