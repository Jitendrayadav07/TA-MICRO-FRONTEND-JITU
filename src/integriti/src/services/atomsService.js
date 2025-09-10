// Service for managing shell atoms loading
class AtomsService {
  constructor() {
    this.atoms = null;
    this.loading = false;
    this.error = null;
  }

  async loadAtoms() {
    if (this.loading) {
      return this.atoms;
    }

    this.loading = true;
    this.error = null;

    try {
      const atomsModule = await import('shell/atoms');
      this.atoms = atomsModule;
      this.loading = false;
      return this.atoms;
    } catch (error) {
      console.error('Failed to load shell atoms:', error);
      this.error = error;
      this.loading = false;
      throw error;
    }
  }

  getAtoms() {
    return this.atoms;
  }

  isLoading() {
    return this.loading;
  }

  getError() {
    return this.error;
  }

  reset() {
    this.atoms = null;
    this.loading = false;
    this.error = null;
  }
}

// Export singleton instance
export const atomsService = new AtomsService();
