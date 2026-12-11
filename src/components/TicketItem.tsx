import {
  deleteTicket,
  setEditingTicket,
  type Ticket,
} from "../stores/ticketStore";

interface TicketItemProps {
  readonly ticket: Ticket;
}

export default function TicketItem(props: TicketItemProps) {
  const priorityClass = {
    1: "priority-low",
    2: "priority-medium",
    3: "priority-high",
  } as const;

  return (
    <div class="ticket-item">
      <div class={`priority-dot ${priorityClass[props.ticket.priority]}`} />

      <h3>{props.ticket.title}</h3>

      <p>{props.ticket.description}</p>

      <button
        type="button"
        class="button"
        onClick={() => deleteTicket(props.ticket)}
      >
        Delete
      </button>

      <button
        type="button"
        class="button"
        onClick={() => setEditingTicket(props.ticket)}
      >
        Edit
      </button>
    </div>
  );
}
