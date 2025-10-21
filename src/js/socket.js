// WebSocket Service for Real-time Updates
import { io } from 'socket.io-client';

export class SocketService {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 1000;
        this.eventListeners = new Map();
        this.isInitialized = false;
    }

    async init(token) {
        if (this.isInitialized) {
            return;
        }

        try {
            this.connect(token);
            this.setupEventListeners();
            this.isInitialized = true;
        } catch (error) {
            console.error('Socket initialization failed:', error);
            throw error;
        }
    }

    connect(token) {
        const socketURL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
        
        this.socket = io(socketURL, {
            auth: {
                token: token
            },
            transports: ['websocket'],
            timeout: 20000,
            forceNew: true
        });

        this.setupConnectionEvents();
    }

    setupConnectionEvents() {
        this.socket.on('connect', () => {
            console.log('WebSocket connected');
            this.isConnected = true;
            this.reconnectAttempts = 0;
            this.emit('connected');
        });

        this.socket.on('disconnect', (reason) => {
            console.log('WebSocket disconnected:', reason);
            this.isConnected = false;
            this.emit('disconnected', reason);
            
            if (reason === 'io server disconnect') {
                // Server disconnected, try to reconnect
                this.handleReconnect();
            }
        });

        this.socket.on('connect_error', (error) => {
            console.error('WebSocket connection error:', error);
            this.emit('connection_error', error);
            this.handleReconnect();
        });

        this.socket.on('reconnect', (attemptNumber) => {
            console.log('WebSocket reconnected after', attemptNumber, 'attempts');
            this.isConnected = true;
            this.reconnectAttempts = 0;
            this.emit('reconnected', attemptNumber);
        });

        this.socket.on('reconnect_error', (error) => {
            console.error('WebSocket reconnection error:', error);
            this.emit('reconnection_error', error);
        });

        this.socket.on('reconnect_failed', () => {
            console.error('WebSocket reconnection failed');
            this.emit('reconnection_failed');
        });
    }

    setupEventListeners() {
        // Parking availability updates
        this.socket.on('availability_update', (data) => {
            this.emit('availability_update', data);
        });

        // Booking confirmations
        this.socket.on('booking_confirmed', (data) => {
            this.emit('booking_confirmed', data);
        });

        // Parking full notifications
        this.socket.on('parking_full', (data) => {
            this.emit('parking_full', data);
        });

        // Price change notifications
        this.socket.on('price_changed', (data) => {
            this.emit('price_changed', data);
        });

        // Valet service updates
        this.socket.on('valet_update', (data) => {
            this.emit('valet_update', data);
        });

        // EV charging updates
        this.socket.on('charging_update', (data) => {
            this.emit('charging_update', data);
        });

        // General notifications
        this.socket.on('notification', (data) => {
            this.emit('notification', data);
        });

        // Error handling
        this.socket.on('error', (error) => {
            console.error('Socket error:', error);
            this.emit('error', error);
        });
    }

    handleReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.error('Max reconnection attempts reached');
            this.emit('max_reconnect_attempts_reached');
            return;
        }

        this.reconnectAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
        
        console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        
        setTimeout(() => {
            if (!this.isConnected) {
                this.socket.connect();
            }
        }, delay);
    }

    // Event system
    on(event, callback) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }

    off(event, callback) {
        if (this.eventListeners.has(event)) {
            const listeners = this.eventListeners.get(event);
            const index = listeners.indexOf(callback);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        }
    }

    emit(event, data) {
        if (this.eventListeners.has(event)) {
            this.eventListeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in socket event listener for ${event}:`, error);
                }
            });
        }
    }

    // Socket actions
    joinParkingLot(parkingLotId) {
        if (this.isConnected) {
            this.socket.emit('join_parking_lot', { parkingLotId });
        }
    }

    leaveParkingLot(parkingLotId) {
        if (this.isConnected) {
            this.socket.emit('leave_parking_lot', { parkingLotId });
        }
    }

    requestLiveAvailability(parkingLotId) {
        if (this.isConnected) {
            this.socket.emit('request_live_availability', { parkingLotId });
        }
    }

    joinBooking(bookingId) {
        if (this.isConnected) {
            this.socket.emit('join_booking', { bookingId });
        }
    }

    leaveBooking(bookingId) {
        if (this.isConnected) {
            this.socket.emit('leave_booking', { bookingId });
        }
    }

    joinValetRequest(requestId) {
        if (this.isConnected) {
            this.socket.emit('join_valet_request', { requestId });
        }
    }

    leaveValetRequest(requestId) {
        if (this.isConnected) {
            this.socket.emit('leave_valet_request', { requestId });
        }
    }

    joinChargingSession(sessionId) {
        if (this.isConnected) {
            this.socket.emit('join_charging_session', { sessionId });
        }
    }

    leaveChargingSession(sessionId) {
        if (this.isConnected) {
            this.socket.emit('leave_charging_session', { sessionId });
        }
    }

    // Utility methods
    isSocketConnected() {
        return this.isConnected && this.socket && this.socket.connected;
    }

    getConnectionState() {
        return this.socket ? this.socket.connected : false;
    }

    reconnect() {
        if (this.socket) {
            this.socket.connect();
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.isConnected = false;
            this.isInitialized = false;
        }
    }

    // Cleanup
    destroy() {
        this.disconnect();
        this.eventListeners.clear();
    }

    // Specific event handlers for parking system
    onAvailabilityUpdate(callback) {
        this.on('availability_update', callback);
    }

    onBookingConfirmed(callback) {
        this.on('booking_confirmed', callback);
    }

    onParkingFull(callback) {
        this.on('parking_full', callback);
    }

    onPriceChanged(callback) {
        this.on('price_changed', callback);
    }

    onValetUpdate(callback) {
        this.on('valet_update', callback);
    }

    onChargingUpdate(callback) {
        this.on('charging_update', callback);
    }

    onNotification(callback) {
        this.on('notification', callback);
    }

    onError(callback) {
        this.on('error', callback);
    }

    onConnected(callback) {
        this.on('connected', callback);
    }

    onDisconnected(callback) {
        this.on('disconnected', callback);
    }

    onReconnected(callback) {
        this.on('reconnected', callback);
    }
}
