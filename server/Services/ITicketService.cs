using Tickets.DTOs;
using Tickets.Models;

namespace Tickets.Services
{
    public interface ITicketService
    {
        Task<TicketDto> CreateAsync(CreateTicketDto dto);

        Task<List<TicketDto>> GetAllAsync(
            TicketStatus? status,
            TicketPriority? priority);

        Task<TicketDto?> GetByIdAsync(int id);

        Task<bool> UpdateStatusAsync(int id, UpdateTicketStatusDto dto);

        Task<bool> DeleteAsync(int id);
    }
}