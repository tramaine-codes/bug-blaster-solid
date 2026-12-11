import { createStore } from "solid-js";

export interface Ticket {
  readonly description: string;
  readonly id: string;
  readonly priority: "1" | "2" | "3";
  readonly title: string;
}

export interface TicketState {
  editingTicket?: Ticket;
  sortPreference: "High to Low" | "Low to High";
  tickets: Array<Ticket>;
}

const ticketStore = createStore<TicketState>({
  sortPreference: "High to Low",
  tickets: [],
});
const [store, setStore] = ticketStore;

export const tickets = () => store.tickets;

export const addTicket = (newTicket: Ticket) => {
  setStore((state) => {
    state.tickets.push(newTicket);
    sortTickets(state);
  });
};

export const updateTicket = (updatedTicket: Ticket) => {
  setStore((state) => {
    const index = state.tickets.findIndex(
      (ticket) => ticket.id === updatedTicket.id,
    );

    if (index !== -1) {
      state.tickets[index] = updatedTicket;
    }

    state.editingTicket = undefined;
    sortTickets(state);
  });
};

export const deleteTicket = (deletedTicket: Ticket) => {
  setStore((state) => {
    if (state.editingTicket?.id === deletedTicket.id) {
      state.editingTicket = undefined;
    }

    state.tickets = state.tickets.filter(({ id }) => id !== deletedTicket.id);
  });
};

export const editingTicket = () => store.editingTicket;

export const setEditingTicket = (ticket: Ticket) => {
  setStore((state) => {
    state.editingTicket = ticket;
  });
};

export const clearEditingTicket = () =>
  setStore((state) => {
    state.editingTicket = undefined;
  });

export const sortPreference = () => store.sortPreference;

export const setSortPreference = (
  sortPreference: TicketState["sortPreference"],
) => {
  setStore((state) => {
    state.sortPreference = sortPreference;
    sortTickets(state);
  });
};

const sortTickets = (state: TicketState) => {
  if (state.sortPreference === "High to Low") {
    state.tickets.sort((x, y) => y.priority.localeCompare(x.priority));
  } else {
    state.tickets.sort((x, y) => x.priority.localeCompare(y.priority));
  }
};
