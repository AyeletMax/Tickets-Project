
using System.ComponentModel.DataAnnotations;
using Tickets.Models;

namespace Tickets.DTOs
{
    public class CreateTicketDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [EnumDataType(typeof(TicketPriority))]
        public TicketPriority Priority { get; set; } = TicketPriority.Medium;
    }
}
