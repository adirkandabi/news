using Backend.Models;

namespace Backend.Services;

public interface IDataService
{
    IReadOnlyList<Article> GetArticles();
    Article? GetArticleById(int id);

    IReadOnlyList<Tag> GetTags();
    Tag? GetTagById(int id);
    IReadOnlyList<Tag> GetTagsByPrefix(string prefix);
}
