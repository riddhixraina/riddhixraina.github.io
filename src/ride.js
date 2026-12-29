// Where a visitor stepped out of the 3D tour. Shared between tabs, and forgotten after an hour.
const key = 'ride-left', hour = 36e5
export const leaveAt = (id, name) => { try { localStorage.setItem(key, JSON.stringify({ id, name, when: Date.now() })) } catch { /* private mode */ } }
export const endRide = () => { try { localStorage.removeItem(key) } catch { /* private mode */ } }
export const leftAt = () => { try { const r = JSON.parse(localStorage.getItem(key)); return r && Date.now() - r.when < hour ? r : null } catch { return null } }
// The invitation to the 3D tour: answered for this visit (this browser tab)
export const asked = () => { try { sessionStorage.setItem('tour-asked', '1') } catch { /* private mode */ } }
export const wasAsked = () => { try { return Boolean(sessionStorage.getItem('tour-asked')) } catch { return false } }
