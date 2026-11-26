using Microsoft.AspNetCore.Mvc;
using Tickets.DTOs;
using Tickets.Models;
using Tickets.Services;

namespace Tickets.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketsController : ControllerBase
    {
        private readonly ITicketService _ticketService;

        public TicketsController(ITicketService ticketService)
        {
            _ticketService = ticketService;
        }

        // POST: api/tickets
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateTicketDto dto)
        {
            var ticket = await _ticketService.CreateAsync(dto);

            return CreatedAtAction(
                nameof(GetById),
                new { id = ticket.Id },
                ticket);
        }

        // GET: api/tickets
        // GET: api/tickets?status=Open
        // GET: api/tickets?priority=High
        [HttpGet]
        public async Task<IActionResult> GetAll(
            [FromQuery] TicketStatus? status,
            [FromQuery] TicketPriority? priority)
        {
            var tickets = await _ticketService.GetAllAsync(
                status, priority);

            return Ok(tickets);
        }

        // GET: api/tickets/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var ticket = await _ticketService.GetByIdAsync(id);

            if (ticket == null)
                return NotFound();

            return Ok(ticket);
        }

        // PATCH: api/tickets/1/status
        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatus(
            int id,
            [FromBody] UpdateTicketStatusDto dto)
        {
            var updated = await _ticketService.UpdateStatusAsync(id, dto);

            if (!updated)
                return NotFound();

            return NoContent();
        }

        // DELETE: api/tickets/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _ticketService.DeleteAsync(id);

            if (!deleted)
                return NotFound();

            return NoContent();
        }
    }
}