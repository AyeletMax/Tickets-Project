
using System.ComponentModel.DataAnnotations;
using Tickets.Models;

namespace Tickets.DTOs
{
    public class UpdateTicketStatusDto
    {
        [Required(ErrorMessage = "Status is required")]
        [EnumDataType(typeof(TicketStatus), ErrorMessage = "Invalid ticket status")]
        public TicketStatus? Status { get; set; }
    }
}

