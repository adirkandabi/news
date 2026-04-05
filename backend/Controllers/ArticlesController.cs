using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ArticlesController(IDataService dataService, ILogger<ArticlesController> logger) : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<Article>> GetAll()
    {
        logger.LogInformation("GET /api/articles");
        return Ok(dataService.GetArticles());
    }

    [HttpGet("{id:int}")]
    public ActionResult<Article> GetById(int id)
    {
        var article = dataService.GetArticleById(id);

        if (article is null)
        {
            logger.LogWarning("GET /api/articles/{Id} — not found", id);
            return NotFound(new { message = $"Article with id {id} was not found." });
        }

        return Ok(article);
    }
}
