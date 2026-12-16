/**
 * Thin bridge between HTTP handlers and Socket.IO. MongoDB stays the source of truth:
 * if a socket event is missed, the dashboard still loads every enquiry through the API.
 */
/** @type {import('socket.io').Server | null} */
let io = null;

export const STAFF_ROOM = 'staff';
export const sessionRoom = (sessionId) => `session:${sessionId}`;

export function attachIo(server) {
  io = server;
}

/** @param {{ id: string, reference: string, name: string, category: string, createdAt: Date }} summary */
export function notifyNewEnquiry(summary) {
  io?.to(STAFF_ROOM).emit('enquiry:new', summary);
}

/** @param {{ id: string, status: string, by: string }} change */
export function notifyEnquiryUpdated(change) {
  io?.to(STAFF_ROOM).emit('enquiry:updated', change);
}

/** Disconnect every socket opened with a given session (on logout or revocation). */
export function disconnectSession(sessionId) {
  io?.in(sessionRoom(String(sessionId))).disconnectSockets(true);
}
